# Plugin contract

Every API integration in `plugins/<category>/index.js` exports one default object with this shape:

```ts
interface Plugin {
  id: string;                 // unique identifier, usually same as category
  category: string;           // route segment: GET /v1/<category>
  providers: string[];        // upstream provider names, in fallback order
  rateLimit?: { perMinute: number };  // defaults to 60/min if omitted
  cacheTtlMs?: number;        // defaults to 30_000ms if omitted
  fetch(params: Record<string, string>, fetchImpl?: typeof fetch): Promise<unknown>;
  normalize(raw: unknown): { source: string; data: unknown };
}
```

## `fetch(params, fetchImpl)`

- `params` is the request's query string, already parsed into an object (`req.query`).
- `fetchImpl` is an optional second argument that defaults to the global `fetch`. Always call it as `fetchImpl(...)`, never `fetch(...)` directly — this is what lets tests inject a mock without hitting the network.
- Throw a plain `Error` (or an `ApiArenaError` from `gateway/src/errors.js` if you want a specific status/code) for anything that should surface as a failed request. The gateway turns thrown errors into a `502 upstream_error` by default.

## `normalize(raw)`

- Takes whatever `fetch` returned and maps it into `{ source, data }`.
- `source` should be the provider name that actually answered (useful once a plugin has fallback providers).
- `data` is whatever shape makes sense for the category — there's no shared schema across categories, only within one.

## Registration

Plugins are auto-discovered: the gateway calls `registry.loadFromDirectory('plugins')` on boot, imports every `plugins/<name>/index.js`, and validates it against the contract above. A plugin that fails validation is skipped with a warning — it never crashes the whole gateway.

## Minimal example

```js
// plugins/example/index.js
const BASE_URL = 'https://api.example.com/v1/thing';

async function fetchThing(params, fetchImpl = globalThis.fetch) {
  const res = await fetchImpl(`${BASE_URL}?id=${params.id}`);
  if (!res.ok) throw new Error(`example API responded with ${res.status}`);
  return res.json();
}

function normalize(raw) {
  return { source: 'example-api', data: { id: raw.id, name: raw.name } };
}

export default {
  id: 'example',
  category: 'example',
  providers: ['example-api'],
  rateLimit: { perMinute: 30 },
  cacheTtlMs: 60_000,
  fetch: fetchThing,
  normalize,
};
```

Pair it with `plugins/example/index.test.js` that injects a fake `fetchImpl` — see any file under `plugins/*/index.test.js` for the pattern. CI runs `npm test`, which requires no network access at all.
