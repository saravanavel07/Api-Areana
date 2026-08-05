import express from 'express';
import { Registry } from './registry.js';
import { Cache } from './cache.js';
import { RateLimiter } from './rateLimiter.js';
import { ApiArenaError } from './errors.js';

const DEFAULT_CACHE_TTL_MS = 30_000;
const DEFAULT_RATE_LIMIT_PER_MINUTE = 60;

// createServer takes its dependencies as arguments so tests can swap in a
// fake registry/cache/rate limiter without touching the filesystem or network.
export function createServer({
  registry = new Registry(),
  cache = new Cache(),
  rateLimiter = new RateLimiter(),
} = {}) {
  const app = express();
  app.disable('x-powered-by');

  app.get('/v1', (req, res) => {
    res.json({
      ok: true,
      categories: registry.list().map((p) => ({ category: p.category, providers: p.providers })),
    });
  });

  app.get('/v1/:category', async (req, res) => {
    const { category } = req.params;
    const plugin = registry.get(category);

    if (!plugin) {
      return res.status(404).json({
        ok: false,
        error: { code: 'unknown_category', message: `No plugin registered for category "${category}"` },
      });
    }

    const apiKey = req.header('x-api-key') || 'anonymous';
    const limit = plugin.rateLimit?.perMinute ?? DEFAULT_RATE_LIMIT_PER_MINUTE;

    if (!rateLimiter.allow(`${apiKey}:${category}`, limit)) {
      return res.status(429).json({
        ok: false,
        error: { code: 'rate_limited', message: 'Too many requests for this category. Try again shortly.' },
      });
    }

    const cacheKey = `${category}:${JSON.stringify(req.query)}`;
    const cached = cache.get(cacheKey);
    if (cached) {
      return res.json({ ok: true, cached: true, ...cached });
    }

    try {
      const raw = await plugin.fetch(req.query);
      const normalized = plugin.normalize(raw);
      const payload = { source: normalized.source, data: normalized.data };
      cache.set(cacheKey, payload, plugin.cacheTtlMs ?? DEFAULT_CACHE_TTL_MS);
      return res.json({ ok: true, cached: false, ...payload });
    } catch (err) {
      const status = err instanceof ApiArenaError ? err.status : 502;
      const code = err instanceof ApiArenaError ? err.code : 'upstream_error';
      return res.status(status).json({ ok: false, error: { code, message: err.message } });
    }
  });

  return app;
}

export async function start(port = process.env.PORT || 3000) {
  const registry = new Registry();
  const pluginsDir = new URL('../../plugins', import.meta.url);
  await registry.loadFromDirectory(pluginsDir);

  const app = createServer({ registry });
  app.listen(port, () => {
    console.log(`API Arena gateway listening on :${port}`);
    console.log(`Try: curl http://localhost:${port}/v1/finance?from=USD&to=EUR`);
  });
  return app;
}

const isDirectRun = process.argv[1] && process.argv[1].endsWith('server.js');
if (isDirectRun) {
  start();
}
