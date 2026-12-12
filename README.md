<div align="center">

# API Arena

### One gateway. Every free API.

<img src="https://readme-typing-svg.demolab.com?font=JetBrains+Mono&weight=600&size=20&pause=1200&color=38BDF8&center=true&vCenter=true&width=720&lines=Discover+and+connect+to+useful+APIs;One+consistent+plugin+contract;Built+for+fast%2C+open-source+contributions" alt="Discover and connect to useful APIs, one consistent plugin contract, built for fast open-source contributions" />

An open-source API gateway that brings useful, free APIs behind a clean, consistent interface. Add an integration as a plugin; API Arena takes care of routing, caching, and rate limiting.

<br />

<img src="https://skillicons.dev/icons?i=nodejs,js,express&perline=3" alt="Node.js, JavaScript, and Express" width="240" />

<br />

<img src="https://img.shields.io/badge/Node.js-18%2B-339933?logo=nodedotjs&logoColor=white" alt="Node.js 18 or newer" />
<img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="MIT license" />
<img src="https://img.shields.io/badge/Contributions-welcome-brightgreen.svg" alt="Contributions welcome" />

</div>

---

## At a glance

API Arena is a small, extensible gateway for integrating APIs through a shared plugin contract. The live gateway is built with **JavaScript, Node.js, and Express**. Its plugin architecture keeps provider-specific requests separate from the gateway's routing and response handling.

| Category | Example endpoint | Provider |
| --- | --- | --- |
| Weather | `/v1/weather?lat=...&lon=...` | Open-Meteo |
| Finance | `/v1/finance?from=USD&to=EUR` | Frankfurter |
| Utilities | `/v1/utilities?ip=...` | ip-api.com |

Use `GET /v1` to discover registered categories and providers. These integrations are currently available; maps, AI, and social integrations are on the roadmap.

## Quick start

**Requirements:** Node.js 18 or newer and npm.

```bash
git clone https://github.com/saravanavel07/Api-Areana.git
cd Api-Areana/api-arena
npm install
npm start
```

The gateway starts at `http://localhost:3000`. Try a request:

```bash
curl "http://localhost:3000/v1/finance?from=USD&to=EUR"
```

Run the test suite (mocked; no upstream API calls required):

```bash
npm test
```

## How it works

```text
Client ──▶ Express gateway ──▶ API plugin ──▶ Provider API
               │                    │
         routing, cache       fetch + normalize
         and rate limits       shared contract
```

Each plugin provides metadata plus `fetch(params)` and `normalize(raw)` functions. The gateway uses the same contract to register and route integrations, while plugins handle communication with their upstream providers.

## Technology

<div align="center">

<img src="https://skillicons.dev/icons?i=nodejs,js,express&perline=3" alt="Node.js, JavaScript, and Express technology icons" width="300" />

**Node.js 18+** · **JavaScript (ES modules)** · **Express 4** · **Node.js test runner**

</div>

## Project structure

```text
api-arena/
├── gateway/       Gateway server, routing, registry, cache, and rate limiter
├── plugins/       API integrations, organized by category
├── starter-kits/  JavaScript starter and Python/Rust reference kits
├── dashboard/     Static project dashboard
└── docs/          Plugin contract and contributor documentation
```

## Contributing

Contributions are welcome. Start with the [contribution guide](api-arena/CONTRIBUTING.md), then read the [plugin contract](api-arena/docs/plugin-contract.md) and choose a starter kit in `api-arena/starter-kits/`.

For the detailed project guide, examples, and API route information, see [`api-arena/README.md`](api-arena/README.md).

## License

This project is released under the [MIT License](api-arena/LICENSE).
