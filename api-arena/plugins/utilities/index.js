// Utilities plugin — IP-API geolocation, no API key required for non-commercial use.
// Note: the free tier is HTTP-only (no TLS). https://ip-api.com/docs
const BASE_URL = 'http://ip-api.com/json';

async function fetchIpInfo(params, fetchImpl = globalThis.fetch) {
  const { ip = '' } = params;
  const url = `${BASE_URL}/${ip}`;
  const res = await fetchImpl(url);
  if (!res.ok) {
    throw new Error(`ip-api responded with ${res.status}`);
  }
  return res.json();
}

function normalize(raw) {
  if (raw.status === 'fail') {
    throw new Error(raw.message || 'ip-api lookup failed');
  }
  return {
    source: 'ip-api',
    data: {
      ip: raw.query,
      city: raw.city,
      country: raw.country,
      lat: raw.lat,
      lon: raw.lon,
    },
  };
}

export default {
  id: 'utilities',
  category: 'utilities',
  providers: ['ip-api'],
  rateLimit: { perMinute: 45 },
  cacheTtlMs: 120_000,
  fetch: fetchIpInfo,
  normalize,
};
