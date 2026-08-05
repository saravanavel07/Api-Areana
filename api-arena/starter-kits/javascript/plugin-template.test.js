import { test } from 'node:test';
import assert from 'node:assert/strict';
import plugin from './plugin-template.js';

test('conforms to the plugin contract', () => {
  assert.equal(typeof plugin.category, 'string');
  assert.equal(typeof plugin.fetch, 'function');
  assert.equal(typeof plugin.normalize, 'function');
  assert.ok(plugin.providers.length > 0);
});

test('fetch builds the right URL and normalize maps the response', async () => {
  const mockFetch = async (url) => {
    // TODO: assert the URL contains what you expect
    return { ok: true, json: async () => ({ /* TODO: sample raw response */ }) };
  };

  const raw = await plugin.fetch({ id: '123' }, mockFetch);
  const normalized = plugin.normalize(raw);

  assert.equal(normalized.source, 'example-provider');
});
