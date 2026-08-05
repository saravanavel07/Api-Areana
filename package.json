import { readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { ApiArenaError } from './errors.js';

const REQUIRED_FIELDS = ['id', 'category', 'providers', 'fetch', 'normalize'];

// The plugin contract every API integration must satisfy. Kept intentionally
// small: two functions and a bit of metadata is enough for the gateway to
// route, cache, and rate-limit any provider the same way.
export function validatePlugin(plugin) {
  for (const field of REQUIRED_FIELDS) {
    if (plugin?.[field] === undefined) {
      throw new ApiArenaError(`Plugin is missing required field "${field}"`, 500, 'invalid_plugin');
    }
  }
  if (typeof plugin.fetch !== 'function') {
    throw new ApiArenaError('Plugin.fetch must be a function', 500, 'invalid_plugin');
  }
  if (typeof plugin.normalize !== 'function') {
    throw new ApiArenaError('Plugin.normalize must be a function', 500, 'invalid_plugin');
  }
  if (!Array.isArray(plugin.providers) || plugin.providers.length === 0) {
    throw new ApiArenaError('Plugin.providers must be a non-empty array', 500, 'invalid_plugin');
  }
  return plugin;
}

export class Registry {
  constructor() {
    this.plugins = new Map();
  }

  register(plugin) {
    validatePlugin(plugin);
    this.plugins.set(plugin.category, plugin);
    return plugin;
  }

  get(category) {
    return this.plugins.get(category);
  }

  list() {
    return [...this.plugins.values()];
  }

  // Loads every plugins/<name>/index.js, registers the ones that pass
  // validation, and logs (without throwing) the ones that don't — a broken
  // plugin should never stop the rest of the gateway from booting.
  async loadFromDirectory(dir) {
    const dirPath = dir instanceof URL ? fileURLToPath(dir) : dir;
    const entries = readdirSync(dirPath, { withFileTypes: true }).filter((e) => e.isDirectory());
    for (const entry of entries) {
      const indexPath = path.join(dirPath, entry.name, 'index.js');
      try {
        const mod = await import(pathToFileURL(indexPath).href);
        this.register(mod.default);
      } catch (err) {
        console.warn(`[registry] skipped plugin "${entry.name}": ${err.message}`);
      }
    }
    return this;
  }
}
