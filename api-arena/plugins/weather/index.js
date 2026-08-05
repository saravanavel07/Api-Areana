// Weather plugin — Open-Meteo, no API key required.
// https://open-meteo.com/en/docs
const BASE_URL = 'https://api.open-meteo.com/v1/forecast';

async function fetchWeather(params, fetchImpl = globalThis.fetch) {
  const { lat, lon } = params;

  if (!lat || !lon) {
    throw new Error(
      'Provide lat & lon query params (city-name geocoding is a good first plugin PR — see CONTRIBUTING.md)'
    );
  }

  const url = `${BASE_URL}?latitude=${lat}&longitude=${lon}&current_weather=true`;
  const res = await fetchImpl(url);
  if (!res.ok) {
    throw new Error(`Open-Meteo responded with ${res.status}`);
  }
  return res.json();
}

function normalize(raw) {
  return {
    source: 'open-meteo',
    data: {
      temperatureC: raw.current_weather?.temperature ?? null,
      windSpeedKmh: raw.current_weather?.windspeed ?? null,
      observedAt: raw.current_weather?.time ?? null,
    },
  };
}

export default {
  id: 'weather',
  category: 'weather',
  providers: ['open-meteo'],
  rateLimit: { perMinute: 60 },
  cacheTtlMs: 60_000,
  fetch: fetchWeather,
  normalize,
};
