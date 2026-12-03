import { pool } from './db';
import { setupSchema } from './schema';

async function migrate() {
  await setupSchema();
  await pool.end();
  console.log('Migrations complete');
}

migrate().catch((error) => {
  console.error(error);
  process.exit(1);
});
