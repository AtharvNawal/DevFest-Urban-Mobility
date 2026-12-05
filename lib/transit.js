import { getGenAI, MODEL_FLASH, ThinkingLevel, parseModelJson } from './gemini.js';
import { makeCacheKey, getCacheStatus } from './cache.js';

const ROUTES_URL = 'https://routes.googleapis.com/directions/v2:computeRoutes';
const FIELD_MASK = [
  'routes.legs.steps.transitDetails',
  'routes.legs.steps.travelMode',
  'routes.legs.startLocation',
  'routes.legs.endLocation',
  'routes.duration',
  'routes.localizedValues',
  'routes.travelAdvisory.transitFare',
].join(',');

let loggedVehicleTypes = false;

function mapStepMode(travelMode, vehicleType) {
  if (travelMode === 'WALK') return 'walk';
  if (vehicleType === 'METRO_RAIL' || vehicleType === 'SUBWAY') return 'metro';
  if (vehicleType === 'BUS' || vehicleType === 'TROLLEYBUS' || vehicleType === 'INTERCITY_BUS') {
    return 'bus';
  }
  if (vehicleType) return 'train';
  return 'bus';
}

function formatLatLng(loc) {
  const ll = loc?.latLng;
  if (ll && typeof ll.latitude === 'number' && typeof ll.longitude === 'number') {
    return { lat: ll.latitude, lng: ll.longitude };
  }
  return null;
}

function formatFare(route) {
  const locFare = route?.localizedValues?.transitFare?.text;
  if (locFare) return locFare;
  const fare = route?.travelAdvisory?.transitFare;
  if (fare && fare.currencyCode && fare.units !== undefined) {
    return `${fare.currencyCode} ${fare.units}`;
  }
  return null;
}

/**
 * Fetches up to 3 transit options from Google Maps Routes API v2
 * and matches them against cached alerts (without starting a new search).
 */
export async function getTransitOptions({ city, origin, destination, language }) {
  const mapsKey = process.env.MAPS_API_KEY?.trim();
  if (!mapsKey) {
    return { options: [], reason: 'transit_unavailable' };
  }

  let data;
  try {
    const resp = await fetch(ROUTES_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': mapsKey,
        'X-Goog-FieldMask': FIELD_MASK,
      },
      body: JSON.stringify({
        origin: { address: `${origin}, ${city}` },
        destination: { address: `${destination}, ${city}` },
        travelMode: 'TRANSIT',
        computeAlternativeRoutes: true,
        languageCode: language || 'en',
      }),
    });

    if (!resp.ok) {
      return { options: [], reason: 'transit_unavailable' };
    }
    data = await resp.json();
  } catch {
    return { options: [], reason: 'transit_unavailable' };
  }

  const routes = Array.isArray(data?.routes) ? data.routes.slice(0, 3) : [];
  if (routes.length === 0) {
    return { options: [], reason: 'no_transit_found' };
  }

  const rawVehicleTypes = new Set();

  const options = routes.map((route) => {
    const leg = route.legs?.[0] || {};
    const rawSteps = Array.isArray(leg.steps) ? leg.steps : [];
    let hasMetro = false;

    const steps = rawSteps.map((step) => {
      const td = step.transitDetails;
      const vehicleType = td?.transitLine?.vehicle?.type || null;
      if (vehicleType) rawVehicleTypes.add(vehicleType);
      if (vehicleType === 'METRO_RAIL' || vehicleType === 'SUBWAY') {
        hasMetro = true;
      }

      const mode = mapStepMode(step.travelMode, vehicleType);
      const agency = td?.transitLine?.agencies?.[0]?.name || null;

      return {
        mode,
        line_name: td?.transitLine?.name || null,
        line_short_name: td?.transitLine?.nameShort || null,
        agency,
        vehicle_type: vehicleType,
        from_stop: td?.stopDetails?.departureStop?.name || null,
        to_stop: td?.stopDetails?.arrivalStop?.name || null,
        stop_count: typeof td?.stopCount === 'number' ? td.stopCount : null,
        headsign: td?.headsign || null,
        departure_text: td?.localizedValues?.departureTime?.time?.text || null,
        arrival_text: td?.localizedValues?.arrivalTime?.time?.text || null,
      };
    });

    return {
      duration_text: route?.localizedValues?.duration?.text || route.duration || '',
      fare_text: formatFare(route),
      has_metro: hasMetro,
      steps,
      notice_checked: false,
      notice_status: 'no_matching_notice',
      notice_title: null,
      notice_source_url: null,
      origin_latlng: formatLatLng(leg.startLocation),
      destination_latlng: formatLatLng(leg.endLocation),
    };
  });

  if (!loggedVehicleTypes && rawVehicleTypes.size > 0) {
    loggedVehicleTypes = true;
    console.log(JSON.stringify({ event: 'transit_vehicle_types', types: [...rawVehicleTypes] }));
  }

  // Match with cached alerts (do not start a new search)
  const cacheKey = makeCacheKey({ city, origin, destination, language });
  const cached = getCacheStatus(cacheKey);
  const alerts = cached.entry?.result?.alerts || [];

  if (alerts.length === 0) {
    return { options };
  }

  try {
    const ai = getGenAI();
    const compactOptions = options.map((opt, idx) => ({
      index: idx,
      stops: opt.steps
        .flatMap((s) => [s.from_stop, s.to_stop, s.headsign, s.line_name])
        .filter(Boolean),
    }));
    const compactAlerts = alerts.map((a, idx) => ({
      index: idx,
      title: a.title,
      where: a.where,
      what_changed: a.what_changed,
      source_url: a.source_url,
    }));

    const prompt = `Match transit options against stored traffic/transit notices.
Options: ${JSON.stringify(compactOptions)}
Notices: ${JSON.stringify(compactAlerts)}

Rules:
- For each option index, set notice_status to "may_be_affected" ONLY if a notice names a place that is on that option's stops or route.
- If "may_be_affected", set alert_index to the matching notice's index.
- Otherwise set notice_status to "no_matching_notice" and alert_index to null.
- Do not invent any facts.
Return JSON only: {"matches": [{"index": 0, "notice_status": "may_be_affected"|"no_matching_notice", "alert_index": number|null}]}`;

    const resp = await ai.models.generateContent({
      model: MODEL_FLASH,
      contents: prompt,
      config: {
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        responseMimeType: 'application/json',
      },
    });
    const parsed = parseModelJson(resp.text);
    if (Array.isArray(parsed?.matches)) {
      for (const m of parsed.matches) {
        const opt = options[m.index];
        if (!opt) continue;
        opt.notice_checked = true;
        if (m.notice_status === 'may_be_affected' && alerts[m.alert_index]) {
          opt.notice_status = 'may_be_affected';
          opt.notice_title = alerts[m.alert_index].title;
          opt.notice_source_url = alerts[m.alert_index].source_url || null;
        } else {
          opt.notice_status = 'no_matching_notice';
        }
      }
    }
  } catch {
    // Keep notice_checked: false on matching failure
  }

  return { options };
}
