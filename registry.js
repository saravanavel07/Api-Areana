// TODO: point this at your provider's docs in a comment, e.g.
// "Weather plugin — Open-Meteo, no API key required. https://open-meteo.com/en/docs"
const BASE_URL = 'https://api.example.com/v1/thing'; // TODO

async function fetchData(params, fetchImpl = globalThis.fetch) {
  // TODO: build the upstream URL from params (query string, path params, etc.)
  const url = `${BASE_URL}?id=${params.id}`;

  const res = await fetchImpl(url);
  if (!res.ok) {
    // Thrown errors become a clean { ok:false, error:{...} } response from the gateway.
    throw new Error(`example API responded with ${res.status}`);
  }
  return res.json();
}

function normalize(raw) {
  // TODO: map the provider's raw response into a stable, minimal shape.
  return {
    source: 'example-provider', // TODO: your provider's name
    data: {
      // TODO: whatever fields matter for this category
    },
  };
}

export default {
  id: 'example',              // TODO
  category: 'example',        // TODO — this becomes GET /v1/example
  providers: ['example-provider'], // TODO
  rateLimit: { perMinute: 30 },    // TODO — respect the upstream's own limits
  cacheTtlMs: 60_000,               // TODO — how fresh does this data need to be?
  fetch: fetchData,
  normalize,
};
