import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Cache } from '../src/cache.js';

test('returns undefined for a key that was never set', () => {
  const cache = new Cache();
  assert.equal(cache.get('missing'), undefined);
});

test('returns the stored value before it expires', () => {
  const cache = new Cache();
  cache.set('k', { a: 1 }, 10_000);
  assert.deepEqual(cache.get('k'), { a: 1 });
});

test('expires entries after their ttl', async () => {
  const cache = new Cache();
  cache.set('k', { a: 1 }, 10);
  await new Promise((r) => setTimeout(r, 25));
  assert.equal(cache.get('k'), undefined);
});
