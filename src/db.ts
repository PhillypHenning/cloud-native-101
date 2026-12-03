import { Pool } from 'pg';
export const pool = new Pool({
  connectionString: 'postgres://app:supersecret@db:5432/app',
});
