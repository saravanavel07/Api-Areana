import { test } from 'node:test';
import assert from 'node:assert/strict';
import plugin from './index.js';

test('finance plugin conforms to the plugin contract', () => {
  assert.equal(plugin.category, 'finance');
  assert.equal(typeof plugin.fetch, 'function');
  assert.equal(typeof plugin.normalize, 'function');
});

test('fetch defaults to USD -> EUR and normalize maps rates through', async () => {
  const calledUrls = [];
  const mockFetch = async (url) => {
    calledUrls.push(url);
    return {
      ok: true,
      json: async () => ({ base: 'USD', date: '2026-08-05', rates: { EUR: 0.92 } }),
    };
  };

  const raw = await plugin.fetch({}, mockFetch);
  const normalized = plugin.normalize(raw);

  assert.match(calledUrls[0], /from=USD/);
  assert.match(calledUrls[0], /to=EUR/);
  assert.equal(normalized.source, 'frankfurter');
  assert.equal(normalized.data.rates.EUR, 0.92);
});

test('fetch surfaces upstream HTTP errors', async () => {
  const mockFetch = async () => ({ ok: false, status: 500 });
  await assert.rejects(() => plugin.fetch({}, mockFetch), /Frankfurter responded with 500/);
});
