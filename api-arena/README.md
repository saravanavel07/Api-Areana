# API Arena

**One gateway. Every free API.**

API Arena is an open-source hub that routes weather, finance, maps, AI, social, and utility APIs through a single endpoint. Add a new API with a pull request; the gateway handles routing, caching, and rate limiting the same way for every plugin.

```bash
curl "http://localhost:3000/v1/finance?from=USD&to=EUR"
```
```json
{ "ok": true, "cached": false, "source": "frankfurter", "data": { "base": "USD", "date": "2026-08-05", "rates": { "EUR": 0.92 } } }
```

## Quickstart

```bash
git clone https://github.com/your-org/api-arena.git
cd api-arena
npm install
npm start        # gateway on http://localhost:3000
```

```bash
npm test          # full suite, zero network calls required
```

## What's live today

| Category | Route | Provider | Auth |
|---|---|---|---|
| Weather | `/v1/weather?lat=&lon=` | [Open-Meteo](https://open-meteo.com) | None |
| Finance | `/v1/finance?from=&to=` | [Frankfurter](https://www.frankfurter.app) | None |
| Utilities | `/v1/utilities?ip=` | [ip-api.com](https://ip-api.com) | None |

`GET /v1` lists every registered category and its providers. See [`API_ARENA_BLUEPRINT.md`](API_ARENA_BLUEPRINT.md) for the full roadmap — maps, AI, and social plugins are next, and a "good first plugin" issue is open for each.

## How it's built

```
                        ┌────────────────────────┐
   client request  ───▶ │   API Arena Gateway     │
   /v1/weather?...      │  (auth · rate-limit ·   │
                        │   routing · caching)    │
                        └───────────┬─────────────┘
                                    │
                 ┌──────────────────┼──────────────────┐
                 ▼                  ▼                  ▼
          plugins/weather    plugins/finance     plugins/utilities  ...
```

Every plugin implements one contract — `fetch(params)` and `normalize(raw)`. The gateway never talks to an upstream API directly, so one broken or slow plugin can't take the rest of the platform down. Full contract: [`docs/plugin-contract.md`](docs/plugin-contract.md).

## Contribute an API

1. Copy a template from [`starter-kits/javascript`](starter-kits/javascript) (JS is the live runtime; Python and Rust kits document the same contract for reference).
2. Wire up a free, ideally key-optional API.
3. Add a test with a mocked fetch — no real network calls in CI.
4. Open a PR. CI runs the full suite on Node 18/20/22.

Details in [`CONTRIBUTING.md`](CONTRIBUTING.md).

## Repo layout

```
api-arena/
├── gateway/          gateway core: server, registry, cache, rate limiter, tests
├── plugins/          one folder per API category
├── starter-kits/     JS (live), Python + Rust (reference contract)
├── dashboard/         static branding/status page (peacock logo, category tiles)
├── docs/             plugin contract spec
└── .github/          CI workflow
```

## License

MIT — see [`LICENSE`](LICENSE).
