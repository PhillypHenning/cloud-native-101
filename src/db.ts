import { Pool } from 'pg';
import { config } from './config';
import { logger } from './logger';

export const pool = new Pool(config.database);

pool.on('error', (error) => {
  logger.error('Database connection lost', { error: error.message });
});
