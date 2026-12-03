import { readFileSync } from 'node:fs';

function required(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable ${name}`);
  }
  return value;
}

function requiredFile(name: string): string {
  return readFileSync(required(name), 'utf8').trim();
}

export const config = {
  port: Number(process.env.PORT ?? 3000),
  logLevel: process.env.LOG_LEVEL ?? 'info',
  database: {
    host: required('DATABASE_HOST'),
    database: required('DATABASE_NAME'),
    user: required('DATABASE_USER'),
    password: requiredFile('DATABASE_PASSWORD_FILE'),
  },
};
