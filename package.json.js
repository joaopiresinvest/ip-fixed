{
  "name": "cellxpert-proxy",
  "version": "1.0.0",
  "description": "Proxy with fixed IP for CellXpert API",
  "main": "cellxpert-proxy.js",
  "scripts": {
    "start": "node cellxpert-proxy.js",
    "dev": "node cellxpert-proxy.js"
  },
  "dependencies": {
    "express": "^4.18.2",
    "cors": "^2.8.5",
    "node-fetch": "^2.6.7"
  },
  "engines": {
    "node": ">=14.0.0"
  }
}