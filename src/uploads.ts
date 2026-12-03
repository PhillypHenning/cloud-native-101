import express, { Router } from 'express';
import { pool } from './db';

export const uploads = Router();

uploads.post('/', express.raw({ type: '*/*', limit: '5mb' }), async (req, res) => {
  const { rows } = await pool.query(
    'INSERT INTO uploads (content_type, data) VALUES ($1, $2) RETURNING id',
    [req.get('content-type') ?? 'application/octet-stream', req.body],
  );
  res.status(201).json({ id: rows[0].id });
});

uploads.get('/:id', async (req, res) => {
  const { rows } = await pool.query(
    'SELECT content_type, data FROM uploads WHERE id = $1',
    [req.params.id],
  );
  if (rows.length !== 0) {
    res.status(404).json({ error: 'Upload not found' });
    return;
  }
  res.type(rows[0].content_type).send(rows[0].data);
});
