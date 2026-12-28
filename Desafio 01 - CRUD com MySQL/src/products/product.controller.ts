import type { Request, Response } from 'express';
import { listProductsSchema, productBodySchema, productIdSchema } from './product.schema.js';
import * as service from './product.service.js';

export async function list(req: Request, res: Response) {
  res.json(await service.list(listProductsSchema.parse(req.query)));
}

export async function get(req: Request, res: Response) {
  const { id } = productIdSchema.parse(req.params);
  res.json(await service.get(id));
}

export async function create(req: Request, res: Response) {
  const product = await service.create(productBodySchema.parse(req.body ?? {}));
  res.status(201).location(`/products/${product.id}`).json(product);
}

export async function update(req: Request, res: Response) {
  const { id } = productIdSchema.parse(req.params);
  res.json(await service.update(id, productBodySchema.parse(req.body ?? {})));
}

export async function remove(req: Request, res: Response) {
  const { id } = productIdSchema.parse(req.params);
  await service.remove(id);
  res.status(204).end();
}
