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
export async function getTransitOptions({ city, origin, destination, language, originLatLng = null }) {
  const mapsKey = process.env.MAPS_API_KEY?.trim();
  if (!mapsKey) {
    return { options: [], reason: 'transit_unavailable' };
  }

  let data;
  let drive = null;
  try {
    const [transitResp, driveResp] = await Promise.all([
      fetch(ROUTES_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Goog-Api-Key': mapsKey,
          'X-Goog-FieldMask': FIELD_MASK,
        },
        body: JSON.stringify({
          origin: originLatLng
            ? { location: { latLng: { latitude: originLatLng.lat, longitude: originLatLng.lng } } }
            : { address: `${origin}, ${city}` },
          destination: { address: `${destination}, ${city}` },
          travelMode: 'TRANSIT',
          computeAlternativeRoutes: true,
          languageCode: language || 'en',
        }),
      }),
      fetch(ROUTES_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Goog-Api-Key': mapsKey,
          'X-Goog-FieldMask':
            'routes.duration,routes.distanceMeters,routes.localizedValues,routes.legs.startLocation,routes.legs.endLocation',
        },
        body: JSON.stringify({
          origin: originLatLng
            ? { location: { latLng: { latitude: originLatLng.lat, longitude: originLatLng.lng } } }
            : { address: `${origin}, ${city}` },
          destination: { address: `${destination}, ${city}` },
          travelMode: 'DRIVE',
          routingPreference: 'TRAFFIC_AWARE',
          languageCode: language || 'en',
        }),
      }).catch(() => null),
    ]);

    if (driveResp && driveResp.ok) {
      const driveData = await driveResp.json().catch(() => null);
      const r0 = driveData?.routes?.[0];
      if (r0) {
        drive = {
          duration_text: r0.localizedValues?.duration?.text || r0.duration || null,
          distance_text: r0.localizedValues?.distance?.text || null,
          origin_latlng: formatLatLng(r0.legs?.[0]?.startLocation),
          destination_latlng: formatLatLng(r0.legs?.[0]?.endLocation),
        };
      }
    }

    if (!transitResp.ok) {
      return { options: [], drive, reason: 'transit_unavailable' };
    }
    data = await transitResp.json();
  } catch {
    return { options: [], drive, reason: 'transit_unavailable' };
  }

  const routes = Array.isArray(data?.routes) ? data.routes.slice(0, 3) : [];
  if (routes.length === 0) {
    return { options: [], drive, reason: 'no_transit_found' };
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
    return { options, drive };
  }

  // Match locally: a second Gemini request delayed every transit response and
  // could imply a connection that was not supported by the notice text.
  for (const option of options) {
    const stopText = option.steps
      .flatMap((step) => [step.from_stop, step.to_stop, step.headsign, step.line_name])
      .filter(Boolean)
      .join(' ')
      .toLocaleLowerCase();
    const match = alerts.find((alert) =>
      (alert.where || []).some((place) => {
        const name = String(place).trim().toLocaleLowerCase();
        return name.length > 2 && stopText.includes(name);
      })
    );
    option.notice_checked = true;
    if (match) {
      option.notice_status = 'may_be_affected';
      option.notice_title = match.title;
      option.notice_source_url = match.source_url || null;
    }
  }

  return { options, drive };
}
