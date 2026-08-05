// Tiny in-memory TTL cache. Swap for Redis in production by implementing
// the same get(key) / set(key, value, ttlMs) shape.
export class Cache {
  constructor() {
    this.store = new Map();
  }

  get(key) {
    const entry = this.store.get(key);
    if (!entry) return undefined;
    if (Date.now() > entry.expires) {
      this.store.delete(key);
      return undefined;
    }
    return entry.value;
  }

  set(key, value, ttlMs) {
    this.store.set(key, { value, expires: Date.now() + ttlMs });
  }

  clear() {
    this.store.clear();
  }
}
