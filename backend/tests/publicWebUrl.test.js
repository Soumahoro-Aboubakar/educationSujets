const test = require('node:test');
const assert = require('node:assert/strict');
const { resolvePublicWebUrl } = require('../config/publicWebUrl');

const prod = (FRONTEND_URL) => resolvePublicWebUrl({ NODE_ENV: 'production', FRONTEND_URL }, { warn: false });

test('production : l’ancien site Render et localhost sont remplacés par fatafalta.com', () => {
  assert.equal(prod('https://fatafalta.onrender.com'), 'https://fatafalta.com');
  assert.equal(prod('https://educationsujets-frontend.onrender.com/'), 'https://fatafalta.com');
  assert.equal(prod('http://localhost:3000'), 'https://fatafalta.com');
  assert.equal(prod(''), 'https://fatafalta.com');
});

test('production : un domaine valide est conservé, sans barre finale', () => {
  assert.equal(prod('https://fatafalta.com/'), 'https://fatafalta.com');
  assert.equal(prod('https://www.fatafalta.com'), 'https://www.fatafalta.com');
});

test('développement : FRONTEND_URL est utilisé tel quel, localhost par défaut', () => {
  assert.equal(resolvePublicWebUrl({ FRONTEND_URL: 'http://192.168.1.5:3000' }), 'http://192.168.1.5:3000');
  assert.equal(resolvePublicWebUrl({}), 'http://localhost:3000');
});
