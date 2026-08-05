# Python starter kit (reference implementation)

The live gateway today is Node.js-only, so a Python plugin doesn't run in-process yet — this template documents the same `fetch` / `normalize` contract in Python so:

- contributors can prototype and unit-test provider logic in the language they know best before porting it to JS, or
- someone can pick up the "Python plugin runner" issue and use this as the reference shape a subprocess/HTTP shim should expose.

## Contract

Same two functions as the JS contract in [`docs/plugin-contract.md`](../../docs/plugin-contract.md):

- `fetch(params: dict, http=requests) -> dict` — calls the upstream API and returns raw JSON.
- `normalize(raw: dict) -> dict` — returns `{"source": ..., "data": {...}}`.

## Use it

```bash
cd starter-kits/python
pip install -r requirements.txt
pytest
```
