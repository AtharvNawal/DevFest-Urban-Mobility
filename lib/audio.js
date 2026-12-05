import { spawn } from 'node:child_process';
import { getGenAI, MODEL_TTS } from './gemini.js';

const NUMBER_WORDS = {
  en: ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'],
  hi: ['शून्य', 'एक', 'दो', 'तीन', 'चार', 'पाँच', 'छह', 'सात', 'आठ'],
  mr: ['शून्य', 'एक', 'दोन', 'तीन', 'चार', 'पाच', 'सहा', 'सात', 'आठ'],
};

export const FIXED_LINES = {
  checking: {
    en: 'Checking, one moment.',
    hi: 'जाँच रहा हूँ, एक पल।',
    mr: 'तपासत आहे, एक क्षण.',
  },
  no_notice: {
    en: 'No notice found for your route.',
    hi: 'इस रास्ते के लिए कोई सूचना नहीं मिली।',
    mr: 'या मार्गासाठी कोणतीही सूचना सापडली नाही.',
  },
  more_alerts: {
    en: '{n} more notices are on screen.',
    hi: '{n} और सूचनाएँ स्क्रीन पर हैं।',
    mr: 'आणखी {n} सूचना स्क्रीनवर आहेत.',
  },
  how_travel: {
    en: 'How will you travel? Bus, metro, cab or auto?',
    hi: 'आप कैसे जाएँगे? बस, मेट्रो, कैब या ऑटो?',
    mr: 'तुम्ही कसे जाणार? बस, मेट्रो, कॅब की ऑटो?',
  },
};

const lineAudioCache = new Map();

export function formatFixedLine(key, language, n = 1) {
  const lang = FIXED_LINES[key]?.[language] ? language : 'en';
  let text = FIXED_LINES[key][lang];
  if (key === 'more_alerts') {
    const clamped = Math.max(1, Math.min(8, Number(n) || 1));
    const word = NUMBER_WORDS[lang][clamped] || String(clamped);
    text = text.replace('{n}', word);
  }
  return text;
}

/**
 * Converts any browser-recorded audio buffer (webm/opus, mp4, ogg, etc.)
 * to 16 kHz mono 16-bit PCM WAV using ffmpeg.
 * Never logs or persists audio.
 */
export function convertToWav16kMono(inputBuffer) {
  return new Promise((resolve, reject) => {
    const ff = spawn('ffmpeg', [
      '-hide_banner',
      '-loglevel',
      'error',
      '-i',
      'pipe:0',
      '-t',
      '30',
      '-ac',
      '1',
      '-ar',
      '16000',
      '-f',
      'wav',
      'pipe:1',
    ]);

    const chunks = [];
    let settled = false;

    const timer = setTimeout(() => {
      if (!settled) {
        settled = true;
        ff.kill('SIGKILL');
        reject(new Error('ffmpeg_timeout'));
      }
    }, 10000);

    ff.stdout.on('data', (chunk) => chunks.push(chunk));
    ff.on('error', (err) => {
      clearTimeout(timer);
      if (!settled) {
        settled = true;
        reject(err);
      }
    });
    ff.on('close', (code) => {
      clearTimeout(timer);
      if (settled) return;
      settled = true;
      if (code === 0 && chunks.length > 0) {
        resolve(Buffer.concat(chunks));
      } else {
        reject(new Error(`ffmpeg_exit_${code}`));
      }
    });

    ff.stdin.on('error', () => {});
    ff.stdin.end(inputBuffer);
  });
}

/**
 * Wraps raw 16-bit signed LE PCM bytes in a 44-byte RIFF/WAV header.
 */
export function wrapPcmAsWav(pcmBuffer, sampleRate = 24000, channels = 1, bitsPerSample = 16) {
  const byteRate = (sampleRate * channels * bitsPerSample) / 8;
  const blockAlign = (channels * bitsPerSample) / 8;
  const header = Buffer.alloc(44);

  header.write('RIFF', 0);
  header.writeUInt32LE(36 + pcmBuffer.length, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16); // PCM chunk size
  header.writeUInt16LE(1, 20); // PCM format
  header.writeUInt16LE(channels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write('data', 36);
  header.writeUInt32LE(pcmBuffer.length, 40);

  return Buffer.concat([header, pcmBuffer]);
}

/**
 * Generates WAV audio bytes using gemini-3.8-flash-lite-tts.
 */
export async function synthesizeSpeech(text, voiceName = 'Kore') {
  const ai = getGenAI();
  const response = await ai.models.generateContent({
    model: MODEL_TTS,
    contents: text,
    config: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: {
            voiceName,
          },
        },
      },
    },
  });

  const parts = response?.candidates?.[0]?.content?.parts || [];
  const audioPart = parts.find((p) => p.inlineData?.data);
  if (!audioPart) {
    throw new Error('tts_no_audio');
  }

  const rawBuf = Buffer.from(audioPart.inlineData.data, 'base64');
  const mime = (audioPart.inlineData.mimeType || '').toLowerCase();

  if (mime.includes('wav')) {
    return { buffer: rawBuf, mimeType: 'audio/wav' };
  }

  // Parse sample rate if present in mimeType (e.g., audio/L16;rate=24000)
  const rateMatch = mime.match(/rate=(\d+)/);
  const sampleRate = rateMatch ? Number(rateMatch[1]) : 24000;
  return {
    buffer: wrapPcmAsWav(rawBuf, sampleRate, 1, 16),
    mimeType: 'audio/wav',
  };
}

/**
 * Returns cached WAV bytes for a fixed line, generating on first use.
 */
export async function getFixedLineAudio(key, language, n = 1) {
  const lang = FIXED_LINES[key]?.[language] ? language : 'en';
  const cacheKey = key === 'more_alerts' ? `${key}|${lang}|${n}` : `${key}|${lang}`;
  if (lineAudioCache.has(cacheKey)) {
    return lineAudioCache.get(cacheKey);
  }
  const text = formatFixedLine(key, lang, n);
  const audio = await synthesizeSpeech(text);
  lineAudioCache.set(cacheKey, audio);
  return audio;
}
