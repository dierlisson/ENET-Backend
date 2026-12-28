import type { Request, Response } from 'express';
import { createTaskSchema, listTasksSchema, taskIdSchema, updateStatusSchema } from './task.schema.js';
import * as service from './task.service.js';

export async function list(req: Request, res: Response) {
  res.json(await service.list(listTasksSchema.parse(req.query)));
}

export async function create(req: Request, res: Response) {
  const task = await service.create(createTaskSchema.parse(req.body ?? {}));
  res.status(201).json(task);
}

export async function updateStatus(req: Request, res: Response) {
  const { id } = taskIdSchema.parse(req.params);
  const { status } = updateStatusSchema.parse(req.body ?? {});
  res.json(await service.updateStatus(id, status));
}

export async function remove(req: Request, res: Response) {
  const { id } = taskIdSchema.parse(req.params);
  await service.remove(id);
  res.status(204).end();
}
