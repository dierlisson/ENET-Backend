import { Router } from 'express';
import { ObjectId } from 'mongodb';
import { HttpError } from '../middlewares/error-handler.js';
import { menuRepository } from './menu.repository.js';
import { createItemSchema, listQuerySchema, updateItemSchema } from './menu.schema.js';

function parseId(id: string): string {
  if (!ObjectId.isValid(id)) throw new HttpError(400, 'id inválido');
  return id;
}

function found<T>(item: T | null): T {
  if (!item) throw new HttpError(404, 'item não encontrado no cardápio');
  return item;
}

export const menuRoutes = Router();

menuRoutes.post('/', async (req, res) => {
  const input = createItemSchema.parse(req.body ?? {});
  res.status(201).json(await menuRepository.create(input));
});

menuRoutes.get('/', async (req, res) => {
  const filter = listQuerySchema.parse(req.query);
  res.json(await menuRepository.findAll(filter));
});

menuRoutes.get('/:id', async (req, res) => {
  res.json(found(await menuRepository.findById(parseId(req.params.id))));
});

menuRoutes.patch('/:id', async (req, res) => {
  const id = parseId(req.params.id);
  const input = updateItemSchema.parse(req.body ?? {});
  res.json(found(await menuRepository.update(id, input)));
});

menuRoutes.delete('/:id', async (req, res) => {
  const removed = await menuRepository.remove(parseId(req.params.id));
  found(removed || null);
  res.status(204).end();
});
