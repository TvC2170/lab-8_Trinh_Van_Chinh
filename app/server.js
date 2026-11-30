'use strict';

const os = require('node:os');
const express = require('express');

function createApp({ redisClient = null, redisConnected = () => Boolean(redisClient?.isReady) } = {}) {
  const app = express();

  app.get('/', (req, res) => {
    res.json({
      message: 'DevOps Lab 8 — CD Pipeline',
      version: '2.0.0',
      env: process.env.NODE_ENV || 'development',
      timestamp: new Date().toISOString(),
      host: os.hostname(),
    });
  });

  app.get('/health', (req, res) => {
    res.json({ status: 'OK', uptime: process.uptime(), redis: redisConnected() ? 'connected' : 'not-configured' });
  });

  app.get('/api/visits', async (req, res, next) => {
    if (!redisClient || !redisConnected()) {
      return res.status(503).json({ status: 'unavailable', message: 'Redis is not configured' });
    }
    try {
      const visits = await redisClient.incr('lab8:visits');
      res.json({ visits });
    } catch (error) {
      next(error);
    }
  });

  app.use((error, req, res, next) => {
    console.error(error);
    res.status(500).json({ status: 'error', message: 'Internal server error' });
  });

  return app;
}

async function start() {
  const { createClient } = require('redis');
  let client = null;
  if (process.env.REDIS_HOST) {
    client = createClient({ url: `redis://${process.env.REDIS_HOST}:${process.env.REDIS_PORT || 6379}` });
    client.on('error', (error) => console.error('Redis client error:', error.message));
    await client.connect();
  }

  const port = Number(process.env.PORT || 3000);
  const server = createApp({ redisClient: client }).listen(port, () => console.log(`App running on :${port}`));
  const shutdown = async () => {
    server.close();
    if (client?.isOpen) await client.quit();
  };
  process.once('SIGTERM', shutdown);
  process.once('SIGINT', shutdown);
}

if (require.main === module) {
  start().catch((error) => {
    console.error('Application startup failed:', error);
    process.exitCode = 1;
  });
}

module.exports = { createApp, start };
