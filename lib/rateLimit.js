/**
 * Simple in-memory per-IP sliding-window rate limiter.
 * Returns Express middleware enforcing `maxRequests` per 60 seconds.
 */
export function createRateLimiter(maxRequests) {
  const windowMs = 60 * 1000;
  const hits = new Map();

  // Periodic cleanup of expired buckets to prevent unbounded memory growth
  const cleanupTimer = setInterval(() => {
    const now = Date.now();
    for (const [ip, timestamps] of hits.entries()) {
      const recent = timestamps.filter((t) => now - t < windowMs);
      if (recent.length === 0) {
        hits.delete(ip);
      } else {
        hits.set(ip, recent);
      }
    }
  }, windowMs);
  cleanupTimer.unref();

  return function rateLimitMiddleware(req, res, next) {
    const forwarded = req.headers['x-forwarded-for'];
    const ip =
      (typeof forwarded === 'string' ? forwarded.split(',')[0].trim() : null) ||
      req.ip ||
      req.socket?.remoteAddress ||
      'unknown';

    const now = Date.now();
    const existing = hits.get(ip) || [];
    const recent = existing.filter((t) => now - t < windowMs);

    if (recent.length >= maxRequests) {
      hits.set(ip, recent);
      return res.status(429).json({ error: 'rate_limited' });
    }

    recent.push(now);
    hits.set(ip, recent);
    next();
  };
}
