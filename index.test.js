import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Registry, validatePlugin } from '../src/registry.js';

function validPlugin(overrides = {}) {
  return {
    id: 'demo',
    category: 'demo',
    providers: ['stub'],
    fetch: async () => ({}),
    normalize: (raw) => ({ source: 'stub', data: raw }),
    ...overrides,
  };
}

test('validatePlugin accepts a well-formed plugin', () => {
  assert.doesNotThrow(() => validatePlugin(validPlugin()));
});

test('validatePlugin rejects a plugin missing a required field', () => {
  const { fetch, ...broken } = validPlugin();
  assert.throws(() => validatePlugin(broken), /missing required field "fetch"/);
});

test('validatePlugin rejects an empty providers list', () => {
  assert.throws(() => validatePlugin(validPlugin({ providers: [] })), /non-empty array/);
});

test('registry registers and retrieves plugins by category', () => {
  const registry = new Registry();
  const plugin = validPlugin();
  registry.register(plugin);
  assert.equal(registry.get('demo'), plugin);
  assert.equal(registry.list().length, 1);
});

test('registry.get returns undefined for an unknown category', () => {
  const registry = new Registry();
  assert.equal(registry.get('nope'), undefined);
});
