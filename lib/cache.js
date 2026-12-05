const THIRTY_MIN_MS = 30 * 60 * 1000;
const SIX_HOURS_MS = 6 * 60 * 60 * 1000;

const store = new Map();
const inFlight = new Map();

export function makeCacheKey({ city, origin, destination, language }) {
  return [city, origin, destination, language]
    .map((v) => String(v || '').trim().toLowerCase())
    .join('|');
}

/**
 * Retrieves cached entry status:
 * - 'fresh' (< 30m)
 * - 'stale' (30m .. 6h)
 * - 'miss' (missing or > 6h)
 */
export function getCacheStatus(key, now = Date.now()) {
  const entry = store.get(key);
  if (!entry) return { status: 'miss', entry: null };

  const age = now - entry.storedAt;
  if (age < THIRTY_MIN_MS) {
    return { status: 'fresh', entry };
  }
  if (age <= SIX_HOURS_MS) {
    return { status: 'stale', entry };
  }
  return { status: 'miss', entry: null };
}

export function setCacheEntry(key, result, now = Date.now()) {
  store.set(key, {
    result,
    checked_at: new Date(now).toISOString(),
    storedAt: now,
  });
}

/**
 * Deduplicates concurrent searches for the same cache key.
 */
export function getOrStartInFlight(key, searchFn) {
  if (inFlight.has(key)) {
    return inFlight.get(key);
  }
  const promise = (async () => {
    try {
      const result = await searchFn();
      setCacheEntry(key, result);
      return store.get(key);
    } finally {
      inFlight.delete(key);
    }
  })();
  inFlight.set(key, promise);
  return promise;
}

export function hasInFlight(key) {
  return inFlight.has(key);
}
