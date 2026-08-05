import { test } from 'node:test';
import assert from 'node:assert/strict';
import plugin from './index.js';

test('utilities plugin conforms to the plugin contract', () => {
  assert.equal(plugin.category, 'utilities');
  assert.equal(typeof plugin.fetch, 'function');
  assert.equal(typeof plugin.normalize, 'function');
});

test('normalize maps a successful lookup', async () => {
  const mockFetch = async () => ({
    ok: true,
    json: async () => ({
      status: 'success',
      query: '8.8.8.8',
      city: 'Mountain View',
      country: 'United States',
      lat: 37.4,
      lon: -122.1,
    }),
  });

  const raw = await plugin.fetch({ ip: '8.8.8.8' }, mockFetch);
  const normalized = plugin.normalize(raw);

  assert.equal(normalized.source, 'ip-api');
  assert.equal(normalized.data.city, 'Mountain View');
});

test('normalize throws on a failed lookup', () => {
  assert.throws(
    () => plugin.normalize({ status: 'fail', message: 'invalid query' }),
    /invalid query/
  );
});
