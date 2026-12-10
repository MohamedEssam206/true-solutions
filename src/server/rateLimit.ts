import "server-only";

/**
 * Small in-memory limiter: at most `limit` hits per key within `windowMs`.
 * Good enough against casual spam on a single server instance; on serverless hosts each
 * instance keeps its own count, so treat it as a soft limit.
 */
export function createRateLimiter(limit: number, windowMs: number) {
  const hits = new Map<string, number[]>();

  return function isAllowed(key: string, now = Date.now()): boolean {
    const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);
    if (recent.length >= limit) {
      hits.set(key, recent);
      return false;
    }
    recent.push(now);
    hits.set(key, recent);
    // drop stale keys now and then so the map cannot grow without bound
    if (hits.size > 5000) {
      for (const [k, times] of hits) if (times.every((time) => now - time >= windowMs)) hits.delete(k);
    }
    return true;
  };
}
