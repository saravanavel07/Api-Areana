# JavaScript starter kit

This is the native runtime — a plugin written here plugs directly into the gateway with no extra glue.

## Use it

1. Copy `plugin-template.js` into `plugins/<your-category>/index.js`.
2. Copy `plugin-template.test.js` alongside it as `index.test.js` and fill in real assertions.
3. Fill in the `TODO`s: base URL, query params, and the `normalize()` mapping.
4. Run `npm test` from the repo root — your plugin's tests run alongside everyone else's.

See [`docs/plugin-contract.md`](../../docs/plugin-contract.md) for the full contract.
