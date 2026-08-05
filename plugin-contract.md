import { test } from 'node:test';
import assert from 'node:assert/strict';
import { RateLimiter } from '../src/rateLimiter.js';

test('allows requests up to the limit and blocks beyond it', () => {
  const rl = new RateLimiter();
  assert.equal(rl.allow('k', 2), true);
  assert.equal(rl.allow('k', 2), true);
  assert.equal(rl.allow('k', 2), false);
});

test('tracks separate buckets per key', () => {
  const rl = new RateLimiter();
  assert.equal(rl.allow('a', 1), true);
  assert.equal(rl.allow('b', 1), true);
  assert.equal(rl.allow('a', 1), false);
  assert.equal(rl.allow('b', 1), false);
});
