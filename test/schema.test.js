// Unit tests for the database schema. They check the SQL statements without
// connecting to a database. `npm test` compiles the TypeScript first, so these
// tests load the compiled code from dist/.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { mkdtempSync, writeFileSync } = require('node:fs');
const { tmpdir } = require('node:os');
const path = require('node:path');

// Loading the schema loads the database module, which may read its settings
// from the environment. The pool only connects when a query runs, so these
// placeholder settings are never used to connect to anything.
const passwordFile = path.join(mkdtempSync(path.join(tmpdir(), 'api-test-')), 'db_password');
writeFileSync(passwordFile, 'placeholder\n');
process.env.DATABASE_URL ??= 'postgres://test:placeholder@localhost:5432/test';
process.env.DATABASE_HOST ??= 'localhost';
process.env.DATABASE_NAME ??= 'test';
process.env.DATABASE_USER ??= 'test';
process.env.DATABASE_PASSWORD_FILE ??= passwordFile;

const { statements } = require('../dist/schema.js');

function tableName(sql) {
  const match = /^CREATE TABLE IF NOT EXISTS (\w+)/.exec(sql.trim());
  return match && match[1];
}

test('there is at least one statement', () => {
  assert.ok(statements.length > 0);
});

test('every statement is safe to run more than once', () => {
  for (const sql of statements) {
    assert.ok(tableName(sql), `Expected CREATE TABLE IF NOT EXISTS, got: ${sql.trim().split('\n')[0]}`);
  }
});

test('no table is created twice', () => {
  const names = statements.map(tableName);
  assert.equal(new Set(names).size, names.length);
});
