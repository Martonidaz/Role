// node --test: nenhuma rota pode devolver a chave do servidor
const { test } = require('node:test');
const assert = require('node:assert');

process.env.GOOGLE_API_KEY = 'chave-do-servidor';
process.env.GOOGLE_MAPS_BROWSER_KEY = 'chave-do-navegador';
require.cache[require.resolve('../config/db')] = { exports: { query: async () => ({ rows: [] }) } };
const core = require('../controllers/coreController');

function resposta() {
    const r = { codigo: 200 };
    r.status = (c) => { r.codigo = c; return r; };
    r.json = r.send = (corpo) => { r.corpo = corpo; return r; };
    return r;
}

test('/config entrega só a chave do navegador', async () => {
    const res = resposta();
    await core.getConfig({}, res);
    assert.strictEqual(res.corpo.googleMapsKey, 'chave-do-navegador');
    assert.ok(!JSON.stringify(res.corpo).includes('chave-do-servidor'));
});

test('/api/foto recusa caminho que não é de foto', async () => {
    const res = resposta();
    await core.getFotoProxy({ query: { ref: '../v1/places:searchText' } }, res);
    assert.strictEqual(res.codigo, 400);
});
