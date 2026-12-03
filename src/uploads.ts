import express, { Router } from 'express';
import { randomUUID } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const uploadsDir = '/app/uploads';

export const uploads = Router();

uploads.post('/', express.raw({ type: '*/*', limit: '5mb' }), async (req, res) => {
  await mkdir(uploadsDir, { recursive: true });
  const id = randomUUID();
  await writeFile(path.join(uploadsDir, id), req.body ?? Buffer.alloc(0));
  res.status(201).json({ id });
});

uploads.get('/:id', async (req, res) => {
  let data: Buffer;
  try {
    data = await readFile(path.join(uploadsDir, path.basename(req.params.id)));
  } catch {
    res.sendStatus(404);
    return;
  }
  res.type('application/octet-stream').send(data);
});
