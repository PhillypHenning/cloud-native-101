import { pool } from './db';

// Every statement must be safe to run more than once.
export const statements = [
  `CREATE TABLE IF NOT EXISTS policies (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name TEXT NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS uploads (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    content_type TEXT NOT NULL,
    data BYTEA NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
  )`,
];

export async function setupSchema() {
  for (const sql of statements) {
    await pool.query(sql);
  }
}
