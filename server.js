import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { getGenAI, MODEL_FLASH, ThinkingLevel, parseModelJson } from './lib/gemini.js';
import { createRateLimiter } from './lib/rateLimit.js';
import { checkLink } from './lib/linkChecker.js';
import { makeCacheKey, getCacheStatus, getOrStartInFlight, hasInFlight } from './lib/cache.js';
import { convertToWav16kMono, synthesizeSpeech, getFixedLineAudio, FIXED_LINES } from './lib/audio.js';
import { getTransitOptions } from './lib/transit.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 8080;

app.set('trust proxy', true);
app.use(express.json({ limit: '2mb' }));
app.use(express.static(path.join(__dirname, 'public')));

const heavyLimiter = createRateLimiter(20);
const lightLimiter = createRateLimiter(60);

const LANG_NAMES = {
  en: 'English',
  hi: 'Hindi',
  mr: 'Marathi',
};

const VALID_MODES = new Set(['bus', 'metro', 'cab', 'auto']);
const VALID_AFFECTS = new Set(['yes', 'no', 'unsure']);
const VALID_ALERT_MODES = new Set(['bus', 'metro', 'road']);

function normalizeLanguage(lang) {
  return LANG_NAMES[lang] ? lang : 'en';
}

function buildAskPrompt({ mode, origin, destination, city, when, language }) {
  const modeStr = mode && VALID_MODES.has(mode) ? mode : 'public transport or road';
  const whenStr = when && String(when).trim() ? String(when).trim() : 'today';
  const languageName = LANG_NAMES[normalizeLanguage(language)];

  return `I travel by ${modeStr} from ${origin} to ${destination} in ${city}, ${whenStr}. Use Google Search to find current notices from the traffic police, the city bus operator and the metro operator for ${city} that affect this trip. Ignore anything already over.
Rules:
- Use only what the article or notice says. Do not add time estimates or advice of your own.
- source_url must be the full link to the specific article or post, never a site's home page. Copy it exactly as the search tool gives it. If you don't have it, use null.
- source_name is the outlet's name only, never a headline.
- alternative: copy exactly, with distances, the U-turn points or alternate routes that apply to my direction of travel. Use null only if the notice gives none.
- where: up to 4 place names from the notice that are on my route, written in ${languageName}.
- Answer in ${languageName}, including place names.
- List every distinct notice you find, up to 8, with the ones that affect my trip first.
- modes: for each notice, which of bus, metro, road it concerns.
- spoken: one sentence, at most 12 words, about this notice only. No dates, no alternatives. Write acronyms as they are spoken in ${languageName}.
- Keep what_changed and why to one short sentence each.
Return JSON only: {language, alerts: [{title, what_changed, where, affects_you (yes/no/unsure), why, alternative, spoken, modes, source_name, source_url}]}`;
}

function looksLikeHeadline(name) {
  if (!name || typeof name !== 'string') return true;
  const trimmed = name.trim();
  if (!trimmed) return true;
  return trimmed.length > 50 || trimmed.split(/\s+/).length > 6;
}

async function generateJsonWithRetry(ai, params) {
  let lastErr = null;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await ai.models.generateContent(params);
      const parsed = parseModelJson(response.text);
      return { parsed, response };
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr;
}

async function runLiveAskSearch({ city, origin, destination, mode, when, language }) {
  const ai = getGenAI();
  const prompt = buildAskPrompt({ mode, origin, destination, city, when, language });

  const { parsed } = await generateJsonWithRetry(ai, {
    model: MODEL_FLASH,
    contents: prompt,
    config: {
      thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
      tools: [{ googleSearch: {} }],
    },
  });

  if (!parsed || !Array.isArray(parsed.alerts)) {
    throw new Error('invalid_search_json');
  }

  const rawAlerts = parsed.alerts.slice(0, 8);
  const alerts = await Promise.all(
    rawAlerts.map(async (item) => {
      const rawUrl = typeof item?.source_url === 'string' ? item.source_url.trim() : null;
      const linkResult = rawUrl
        ? await checkLink(rawUrl)
        : { ok: false, finalUrl: null, published: null, siteName: null };

      let sourceName = typeof item?.source_name === 'string' ? item.source_name.trim() : '';
      if (linkResult.ok && looksLikeHeadline(sourceName) && linkResult.siteName) {
        sourceName = linkResult.siteName;
      }
      if (!sourceName) {
        sourceName = linkResult.siteName || 'Official source';
      }

      const affectsYou = VALID_AFFECTS.has(item?.affects_you) ? item.affects_you : 'unsure';
      const modes = Array.isArray(item?.modes)
        ? item.modes.filter((m) => VALID_ALERT_MODES.has(m))
        : [];

      return {
        title: String(item?.title || '').trim(),
        what_changed: String(item?.what_changed || '').trim(),
        where: Array.isArray(item?.where) ? item.where.slice(0, 4).map(String) : [],
        affects_you: affectsYou,
        why: String(item?.why || '').trim(),
        alternative: item?.alternative ? String(item.alternative).trim() : null,
        spoken: String(item?.spoken || '').trim(),
        modes,
        source_name: sourceName,
        source_url: linkResult.ok ? linkResult.finalUrl : null,
        published: linkResult.ok ? linkResult.published : null,
      };
    })
  );

  return { alerts };
}

app.get('/healthz', (_req, res) => {
  res.type('text/plain').send('ok');
});

app.post('/api/understand', heavyLimiter, async (req, res) => {
  const startMs = Date.now();
  try {
    const { text, audio_base64, audio_mime, language, lat, lng } = req.body || {};
    const hasAudio = typeof audio_base64 === 'string' && audio_base64.length > 0;
    const hasText = typeof text === 'string' && text.trim().length > 0;

    if (!hasAudio && !hasText) {
      return res.status(400).json({ error: 'bad_request' });
    }
    if (hasText && text.length > 300) {
      return res.status(400).json({ error: 'bad_request' });
    }

    const hintLang = normalizeLanguage(language);
    const ai = getGenAI();

    let parts = [];
    if (hasAudio) {
      if (typeof audio_mime !== 'string' || !audio_mime.trim()) {
        return res.status(400).json({ error: 'audio_format' });
      }
      let wavBuffer;
      try {
        const rawAudio = Buffer.from(audio_base64, 'base64');
        if (rawAudio.length === 0) {
          return res.status(400).json({ error: 'audio_format' });
        }
        wavBuffer = await convertToWav16kMono(rawAudio);
      } catch {
        return res.status(400).json({ error: 'audio_format' });
      }
      parts.push({
        inlineData: {
          mimeType: 'audio/wav',
          data: wavBuffer.toString('base64'),
        },
      });
    }

    const prompt = `Extract commute details from the user's ${hasAudio ? 'spoken audio' : 'message'}.
${hasText ? `User message: ${JSON.stringify(text.trim())}` : ''}
Preferred UI language code: ${hintLang}
Optional GPS coordinates (use only if city is not mentioned): ${
      typeof lat === 'number' && typeof lng === 'number' ? `${lat}, ${lng}` : 'none'
    }

Rules:
- Supported languages: en (English), hi (Hindi), mr (Marathi).
- Detect the language of the user's message. If it is en, hi, or mr, set language to that code. If it is another language, set language to "en" and set language_note to "Only English, Hindi and Marathi are supported."
- Write city, state, origin, and destination in English.
- Write origin_local and destination_local in the user's language (matching "language").
- mode must be one of: "bus", "metro", "cab", "auto", or null if not stated.
- when defaults to "today" if not stated.
- If city is unambiguous (e.g., Pune -> Maharashtra, Mumbai -> Maharashtra, Delhi -> Delhi, Bengaluru -> Karnataka), fill state automatically instead of returning needs.
- If city, state, origin, or destination is missing or ambiguous (for example, the same city name exists in several states), return:
  {"needs": "city"|"state"|"origin"|"destination", "options": ["..."], "understood": {...}}
  (include "options" only when disambiguating, e.g. state options).
- Otherwise return:
  {"understood": {"city": "...", "state": "...", "origin": "...", "destination": "...", "origin_local": "...", "destination_local": "...", "mode": null, "when": "today", "language": "en"}}
Return JSON only.`;

    parts.push({ text: prompt });

    const { parsed } = await generateJsonWithRetry(ai, {
      model: MODEL_FLASH,
      contents: [{ role: 'user', parts }],
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: 'application/json',
      },
    });

    if (!parsed || typeof parsed !== 'object' || !parsed.understood) {
      return res.status(400).json({ error: 'bad_request' });
    }

    const u = parsed.understood;
    const understood = {
      city: u.city ?? null,
      state: u.state ?? null,
      origin: u.origin ?? null,
      destination: u.destination ?? null,
      origin_local: u.origin_local ?? u.origin ?? null,
      destination_local: u.destination_local ?? u.destination ?? null,
      mode: VALID_MODES.has(u.mode) ? u.mode : null,
      when: u.when || 'today',
      language: normalizeLanguage(u.language || hintLang),
    };
    if (u.language_note) {
      understood.language_note = String(u.language_note);
    }

    const understandMs = Date.now() - startMs;
    console.log(JSON.stringify({ event: 'understand', understand_ms: understandMs, total_ms: understandMs }));

    if (parsed.needs && ['city', 'state', 'origin', 'destination'].includes(parsed.needs)) {
      const out = { needs: parsed.needs, understood };
      if (Array.isArray(parsed.options) && parsed.options.length > 0) {
        out.options = parsed.options.map(String);
      }
      return res.json(out);
    }

    if (!understood.city || !understood.state || !understood.origin || !understood.destination) {
      const missing = !understood.city
        ? 'city'
        : !understood.state
          ? 'state'
          : !understood.origin
            ? 'origin'
            : 'destination';
      return res.json({ needs: missing, understood });
    }

    return res.json({ understood });
  } catch (err) {
    console.log(JSON.stringify({ event: 'understand_error', understand_ms: Date.now() - startMs, status: err?.status }));
    if (err?.status === 429) {
      return res.status(429).json({ error: 'rate_limited' });
    }
    return res.status(502).json({ error: 'search_unavailable' });
  }
});

app.post('/api/ask', heavyLimiter, async (req, res) => {
  const startMs = Date.now();
  try {
    const { city, origin, destination, mode, when, language, refresh } = req.body || {};
    if (
      typeof city !== 'string' ||
      !city.trim() ||
      typeof origin !== 'string' ||
      !origin.trim() ||
      typeof destination !== 'string' ||
      !destination.trim()
    ) {
      return res.status(400).json({ error: 'bad_request' });
    }

    const cleanCity = city.trim().slice(0, 100);
    const cleanOrigin = origin.trim().slice(0, 150);
    const cleanDest = destination.trim().slice(0, 150);
    const lang = normalizeLanguage(language);

    const cacheKey = makeCacheKey({
      city: cleanCity,
      origin: cleanOrigin,
      destination: cleanDest,
      language: lang,
    });

    if (!refresh) {
      const { status, entry } = getCacheStatus(cacheKey);
      if (status === 'fresh') {
        const totalMs = Date.now() - startMs;
        console.log(JSON.stringify({ event: 'ask', cache: 'hit', stale: false, total_ms: totalMs }));
        return res.json({
          checked_at: entry.checked_at,
          cached: true,
          stale: false,
          alerts: entry.result.alerts,
        });
      }

      if (status === 'stale') {
        if (!hasInFlight(cacheKey)) {
          getOrStartInFlight(cacheKey, () =>
            runLiveAskSearch({
              city: cleanCity,
              origin: cleanOrigin,
              destination: cleanDest,
              mode,
              when,
              language: lang,
            })
          ).catch(() => {});
        }
        const totalMs = Date.now() - startMs;
        console.log(JSON.stringify({ event: 'ask', cache: 'hit', stale: true, total_ms: totalMs }));
        return res.json({
          checked_at: entry.checked_at,
          cached: true,
          stale: true,
          alerts: entry.result.alerts,
        });
      }
    }

    const searchStart = Date.now();
    const entry = await getOrStartInFlight(cacheKey, () =>
      runLiveAskSearch({
        city: cleanCity,
        origin: cleanOrigin,
        destination: cleanDest,
        mode,
        when,
        language: lang,
      })
    );
    const searchMs = Date.now() - searchStart;
    const totalMs = Date.now() - startMs;
    console.log(
      JSON.stringify({
        event: 'ask',
        cache: 'miss',
        search_ms: searchMs,
        total_ms: totalMs,
        count: entry.result.alerts.length,
      })
    );

    return res.json({
      checked_at: entry.checked_at,
      cached: false,
      stale: false,
      alerts: entry.result.alerts,
    });
  } catch (err) {
    console.log(JSON.stringify({ event: 'ask_error', search_ms: Date.now() - startMs, status: err?.status }));
    if (err?.status === 429) {
      return res.status(429).json({ error: 'rate_limited' });
    }
    return res.status(502).json({ error: 'search_unavailable' });
  }
});

app.post('/api/tts', lightLimiter, async (req, res) => {
  const startMs = Date.now();
  try {
    const { text } = req.body || {};
    if (typeof text !== 'string' || !text.trim() || text.length > 300) {
      return res.status(400).json({ error: 'bad_request' });
    }
    const audio = await synthesizeSpeech(text.trim());
    console.log(JSON.stringify({ event: 'tts', tts_ms: Date.now() - startMs }));
    res.type(audio.mimeType).send(audio.buffer);
  } catch (err) {
    console.log(JSON.stringify({ event: 'tts_error', tts_ms: Date.now() - startMs, status: err?.status }));
    const code = err?.status === 429 ? 429 : 502;
    res.status(code).json({ error: err?.status === 429 ? 'rate_limited' : 'tts_unavailable' });
  }
});

app.get('/api/line', lightLimiter, async (req, res) => {
  const startMs = Date.now();
  try {
    const { key, language, n } = req.query;
    if (!key || !FIXED_LINES[key]) {
      return res.status(400).json({ error: 'bad_request' });
    }
    const lang = normalizeLanguage(language);
    const audio = await getFixedLineAudio(key, lang, n);
    console.log(JSON.stringify({ event: 'line', key, lang, tts_ms: Date.now() - startMs }));
    res.type(audio.mimeType).send(audio.buffer);
  } catch (err) {
    console.log(JSON.stringify({ event: 'line_error', tts_ms: Date.now() - startMs, status: err?.status }));
    const code = err?.status === 429 ? 429 : 502;
    res.status(code).json({ error: err?.status === 429 ? 'rate_limited' : 'tts_unavailable' });
  }
});

app.post('/api/transit', lightLimiter, async (req, res) => {
  const startMs = Date.now();
  const { city, origin, destination, language, originLatLng } = req.body || {};
  if (
    typeof city !== 'string' ||
    !city.trim() ||
    typeof origin !== 'string' ||
    !origin.trim() ||
    typeof destination !== 'string' ||
    !destination.trim()
  ) {
    return res.status(400).json({ error: 'bad_request' });
  }

  const safeOriginLatLng = originLatLng &&
    Number.isFinite(originLatLng.lat) && Number.isFinite(originLatLng.lng) &&
    Math.abs(originLatLng.lat) <= 90 && Math.abs(originLatLng.lng) <= 180
    ? { lat: originLatLng.lat, lng: originLatLng.lng }
    : null;
  const result = await getTransitOptions({
    city: city.trim(),
    origin: origin.trim(),
    destination: destination.trim(),
    language: normalizeLanguage(language),
    originLatLng: safeOriginLatLng,
  });
  console.log(
    JSON.stringify({
      event: 'transit',
      count: result.options.length,
      reason: result.reason || null,
      total_ms: Date.now() - startMs,
    })
  );
  return res.json(result);
});

async function runWarmUp() {
  const raw = process.env.WARM_ROUTE?.trim();
  if (!raw) return;
  try {
    const route = JSON.parse(raw);
    if (!route?.city || !route?.origin || !route?.destination) return;
    const lang = normalizeLanguage(route.language);
    const cacheKey = makeCacheKey({
      city: route.city,
      origin: route.origin,
      destination: route.destination,
      language: lang,
    });
    console.log(JSON.stringify({ event: 'warmup_start' }));
    await Promise.allSettled([
      getOrStartInFlight(cacheKey, () =>
        runLiveAskSearch({
          city: route.city,
          origin: route.origin,
          destination: route.destination,
          language: lang,
        })
      ),
      getFixedLineAudio('checking', lang),
      getFixedLineAudio('no_notice', lang),
    ]);
    console.log(JSON.stringify({ event: 'warmup_done' }));
  } catch (err) {
    console.log(JSON.stringify({ event: 'warmup_failed', message: err?.message }));
  }
}

app.listen(PORT, () => {
  console.log(`RaahAI listening on port ${PORT}`);
  runWarmUp();
});
