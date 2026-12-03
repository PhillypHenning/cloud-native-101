import express from 'express';
import settings from './config.json';
import { logger } from './logger';
import { setupSchema } from './schema';
import { uploads } from './uploads';

const app = express();

app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  res.on('finish', () => {
    // Request lines are info-level, so skip them at the warn and error levels.
    if (settings.logLevel === 'warn' || settings.logLevel === 'error') {
      return;
    }
    logger.info('request', {
      method: req.method,
      path,
      status: res.statusCode,
      durationMs: Date.now() - start,
    });
  });
  next();
});

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/uploads', uploads);

setupSchema().then(() => {
  app.listen(settings.port, () => console.log(`API listening on port ${settings.port}`));
});
