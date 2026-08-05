# Rust starter kit (reference implementation)

Same status as the Python kit: the live gateway is Node.js-only today, so this
documents the `fetch` / `normalize` contract in Rust for prototyping and for
whoever picks up a native/WASM plugin runner. See
[`docs/plugin-contract.md`](../../docs/plugin-contract.md) for the canonical
contract.

## Use it

```bash
cd starter-kits/rust
cargo test
```
