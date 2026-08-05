import { test } from 'node:test';
import assert from 'node:assert/strict';
import plugin from './index.js';

test('weather plugin conforms to the plugin contract', () => {
  assert.equal(plugin.category, 'weather');
  assert.ok(Array.isArray(plugin.providers) && plugin.providers.length > 0);
  assert.equal(typeof plugin.fetch, 'function');
  assert.equal(typeof plugin.normalize, 'function');
});

test('fetch calls Open-Meteo with the given coordinates and normalize maps the shape', async () => {
  const calledUrls = [];
  const mockFetch = async (url) => {
    calledUrls.push(url);
    return {
      ok: true,
      json: async () => ({
        current_weather: { temperature: 21.4, windspeed: 12.3, time: '2026-08-05T10:00' },
      }),
    };
  };

  const raw = await plugin.fetch({ lat: '38.72', lon: '-9.14' }, mockFetch);
  const normalized = plugin.normalize(raw);

  assert.match(calledUrls[0], /latitude=38.72/);
  assert.match(calledUrls[0], /longitude=-9.14/);
  assert.equal(normalized.source, 'open-meteo');
  assert.equal(normalized.data.temperatureC, 21.4);
  assert.equal(normalized.data.windSpeedKmh, 12.3);
});

test('fetch rejects when coordinates are missing', async () => {
  await assert.rejects(() => plugin.fetch({}, async () => ({})), /Provide lat & lon/);
});

test('fetch surfaces upstream HTTP errors', async () => {
  const mockFetch = async () => ({ ok: false, status: 503 });
  await assert.rejects(
    () => plugin.fetch({ lat: '1', lon: '2' }, mockFetch),
    /Open-Meteo responded with 503/
  );
});
