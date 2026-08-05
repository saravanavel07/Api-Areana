// Fixed-window token bucket, keyed by "<apiKey>:<category>".
// Good enough for a single gateway instance; swap for a shared store
// (Redis INCR + EXPIRE) once you run more than one replica.
export class RateLimiter {
  constructor() {
    this.buckets = new Map();
  }

  allow(key, limitPerMinute) {
    const now = Date.now();
    const windowMs = 60_000;
    const bucket = this.buckets.get(key) || { count: 0, windowStart: now };

    if (now - bucket.windowStart > windowMs) {
      bucket.count = 0;
      bucket.windowStart = now;
    }

    bucket.count += 1;
    this.buckets.set(key, bucket);
    return bucket.count <= limitPerMinute;
  }

  reset() {
    this.buckets.clear();
  }
}
