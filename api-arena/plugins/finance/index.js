// Finance plugin — Frankfurter (European Central Bank rates), no API key required.
// https://www.frankfurter.app/docs/
const BASE_URL = 'https://api.frankfurter.app/latest';

async function fetchRates(params, fetchImpl = globalThis.fetch) {
  const { from = 'USD', to = 'EUR' } = params;
  const url = `${BASE_URL}?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`;
  const res = await fetchImpl(url);
  if (!res.ok) {
    throw new Error(`Frankfurter responded with ${res.status}`);
  }
  return res.json();
}

function normalize(raw) {
  return {
    source: 'frankfurter',
    data: {
      base: raw.base,
      date: raw.date,
      rates: raw.rates,
    },
  };
}

export default {
  id: 'finance',
  category: 'finance',
  providers: ['frankfurter'],
  rateLimit: { perMinute: 60 },
  cacheTtlMs: 300_000,
  fetch: fetchRates,
  normalize,
};
