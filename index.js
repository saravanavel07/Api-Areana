import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from '../src/server.js';
import { Registry } from '../src/registry.js';
import { Cache } from '../src/cache.js';
import { RateLimiter } from '../src/rateLimiter.js';

function fakePlugin(overrides = {}) {
  return {
    id: 'fake',
    category: 'fake',
    providers: ['stub'],
    rateLimit: { perMinute: 2 },
    fetch: async () => ({ value: 42 }),
    normalize: (raw) => ({ source: 'stub', data: raw }),
    ...overrides,
  };
}

async function bootServer(t, plugin) {
  const registry = new Registry();
  registry.register(plugin);
  const app = createServer({ registry, cache: new Cache(), rateLimiter: new RateLimiter() });
  const server = app.listen(0);
  t.after(() => server.close());
  const { port } = server.address();
  return `http://127.0.0.1:${port}`;
}

test('GET /v1 lists registered categories', async (t) => {
  const base = await bootServer(t, fakePlugin());
  const res = await fetch(`${base}/v1`);
  const body = await res.json();
  assert.equal(res.status, 200);
  assert.deepEqual(body.categories, [{ category: 'fake', providers: ['stub'] }]);
});

test('GET /v1/:category returns normalized data on a cache miss', async (t) => {
  const base = await bootServer(t, fakePlugin());
  const res = await fetch(`${base}/v1/fake`);
  const body = await res.json();
  assert.equal(res.status, 200);
  assert.equal(body.ok, true);
  assert.equal(body.cached, false);
  assert.deepEqual(body.data, { value: 42 });
});

test('GET /v1/:category serves a cached response on the second call', async (t) => {
  let calls = 0;
  const plugin = fakePlugin({
    rateLimit: { perMinute: 10 },
    fetch: async () => {
      calls += 1;
      return { value: calls };
    },
  });
  const base = await bootServer(t, plugin);
  await fetch(`${base}/v1/fake`);
  const res = await fetch(`${base}/v1/fake`);
  const body = await res.json();
  assert.equal(body.cached, true);
  assert.equal(calls, 1);
});

test('GET /v1/:category 404s for an unregistered category', async (t) => {
  const base = await bootServer(t, fakePlugin());
  const res = await fetch(`${base}/v1/not-a-real-category`);
  assert.equal(res.status, 404);
});

test('GET /v1/:category 429s once the rate limit is exceeded', async (t) => {
  const base = await bootServer(t, fakePlugin({ rateLimit: { perMinute: 1 } }));
  await fetch(`${base}/v1/fake`);
  const res = await fetch(`${base}/v1/fake?x=1`); // different query, still same limiter key
  assert.equal(res.status, 429);
});

test('GET /v1/:category returns a 502 with a clean error body when a plugin throws', async (t) => {
  const plugin = fakePlugin({
    rateLimit: { perMinute: 10 },
    fetch: async () => {
      throw new Error('upstream is down');
    },
  });
  const base = await bootServer(t, plugin);
  const res = await fetch(`${base}/v1/fake`);
  const body = await res.json();
  assert.equal(res.status, 502);
  assert.equal(body.ok, false);
  assert.equal(body.error.code, 'upstream_error');
});
