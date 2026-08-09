# Combined README

This file combines the contents of `README (1).md` and `README (3).md` into a single document.

---

## Tests (from README (1).md)

```python
from plugin_template import fetch, normalize


class FakeResponse:
    def __init__(self, payload):
        self._payload = payload

    def raise_for_status(self):
        pass

    def json(self):
        return self._payload


class FakeHttp:
    def __init__(self, payload):
        self.payload = payload
        self.calls = []

    def get(self, url, params=None):
        self.calls.append((url, params))
        return FakeResponse(self.payload)


def test_fetch_calls_upstream_with_params():
    fake_http = FakeHttp({"id": "123", "name": "Example"})
    raw = fetch({"id": "123"}, http=fake_http)
    assert fake_http.calls[0][1] == {"id": "123"}
    assert raw["id"] == "123"


def test_normalize_returns_shared_shape():
    result = normalize({"id": "123", "name": "Example"})
    assert result["source"] == "example-provider"
    assert "data" in result
```

---

## Rate limiter (from README (3).md)

```javascript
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
```

---
