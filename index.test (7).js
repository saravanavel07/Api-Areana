{
  "name": "api-arena",
  "version": "0.1.0",
  "description": "Open-source gateway that routes weather, finance, maps, AI, social, and utility APIs through one endpoint.",
  "type": "module",
  "license": "MIT",
  "engines": { "node": ">=18" },
  "scripts": {
    "start": "node gateway/src/server.js",
    "test": "node --test \"gateway/test/**/*.test.js\" \"plugins/**/*.test.js\"",
    "dev": "node --watch gateway/src/server.js"
  },
  "dependencies": {
    "express": "^4.19.2"
  }
}
