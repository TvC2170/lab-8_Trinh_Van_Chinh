'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const { createApp } = require('./server');

async function withServer(app, fn) {
  const server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  try {
    await fn(`http://127.0.0.1:${server.address().port}`);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

test('GET / returns the Lab 8 application identity', async () => {
  await withServer(createApp(), async (url) => {
    const response = await fetch(url);
    const body = await response.json();
    assert.equal(response.status, 200);
    assert.equal(body.version, '2.0.0');
    assert.match(body.message, /DevOps Lab 8/);
  });
});

test('GET /health reports a healthy application', async () => {
  await withServer(createApp(), async (url) => {
    const response = await fetch(`${url}/health`);
    const body = await response.json();
    assert.equal(response.status, 200);
    assert.equal(body.status, 'OK');
    assert.equal(body.redis, 'not-configured');
  });
});

test('GET /api/visits requires a configured Redis client', async () => {
  await withServer(createApp(), async (url) => {
    const response = await fetch(`${url}/api/visits`);
    assert.equal(response.status, 503);
  });
});

test('GET /api/visits increments the Redis counter', async () => {
  let count = 0;
  const app = createApp({ redisClient: { isReady: true, incr: async () => ++count } });
  await withServer(app, async (url) => {
    assert.deepEqual(await (await fetch(`${url}/api/visits`)).json(), { visits: 1 });
    assert.deepEqual(await (await fetch(`${url}/api/visits`)).json(), { visits: 2 });
  });
});
