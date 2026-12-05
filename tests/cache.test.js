import test from 'node:test';
import assert from 'node:assert/strict';
import { makeCacheKey, getCacheStatus, setCacheEntry } from '../lib/cache.js';

test('cache returns fresh under 30m, stale between 30m and 6h, miss after 6h', () => {
  const key = makeCacheKey({ city: ' Pune ', origin: 'Swargate', destination: 'Katraj', language: 'mr' });
  assert.equal(key, 'pune|swargate|katraj|mr');

  const t0 = 1_700_000_000_000;
  setCacheEntry(key, { alerts: [] }, t0);

  assert.equal(getCacheStatus(key, t0 + 10 * 60 * 1000).status, 'fresh');
  assert.equal(getCacheStatus(key, t0 + 35 * 60 * 1000).status, 'stale');
  assert.equal(getCacheStatus(key, t0 + 7 * 60 * 60 * 1000).status, 'miss');
});
