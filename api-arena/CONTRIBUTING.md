# Contributing to API Arena

Thanks for considering adding a plugin or improving the gateway. This is meant to be a fast, low-friction path — most contributions are one small module plus one test file.

## Add a new API in four steps

1. **Fork a starter kit.** Pick the language you're most comfortable in from `starter-kits/` (JavaScript is the one that plugs directly into the live gateway today; Python and Rust document the same contract for future language runners — see the note in each kit's README).
2. **Wire up the provider.** Point `fetch()` at a free, ideally key-optional API, and map its response in `normalize()`. Full contract: [`docs/plugin-contract.md`](docs/plugin-contract.md).
3. **Write the test.** Copy the pattern from any `plugins/*/index.test.js` — inject a fake `fetchImpl`, assert the URL you built and the shape `normalize()` returns. No real network calls in tests, ever.
4. **Open a pull request.** CI runs `npm test` on Node 18/20/22 automatically. Once it's green and a maintainer skims the diff, it merges and goes live.

## Ground rules for a plugin PR

- One category per PR. Keep the diff reviewable.
- No API keys committed. If a provider needs a key, read it from `process.env` and document the variable in the plugin's own comment block.
- Respect the upstream provider's terms of service and rate limits — check their docs before adding them to `plugins/`.
- `plugin.fetch` must accept an injectable `fetchImpl` (see [`docs/plugin-contract.md`](docs/plugin-contract.md)) so it's testable without hitting the network.
- Every plugin needs at least one test that exercises `fetch` with a mock and one that exercises `normalize` directly.

## Local setup

```bash
npm install
npm test          # runs the full suite, no network required
npm start          # boots the gateway on :3000
npm run dev        # same, with --watch
```

## Reporting issues

Bug reports and "good first plugin" requests both welcome — tag the latter with a category you'd like to see and we'll scaffold the issue with links to a suitable free API.

## Code of conduct

Be respectful, assume good faith, and keep review feedback about the code, not the person. Full details in `CODE_OF_CONDUCT.md`.
