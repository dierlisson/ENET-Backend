import { AppError } from '../errors/app-error.js';
import type { TaskStatus } from './task.model.js';
import * as repository from './task.repository.js';
import type { CreateTaskInput, ListTasksQuery } from './task.schema.js';

const notFound = () => new AppError(404, 'Tarefa não encontrada');

export function list(query: ListTasksQuery) {
  return repository.findAll(query);
}

export function create({ description, ...input }: CreateTaskInput) {
  return repository.create({
    ...input,
    // Campo opcional: se não veio, ele nem entra no documento.
    ...(description ? { description } : {}),
    createdAt: new Date(),
  });
}

export async function updateStatus(id: string, status: TaskStatus) {
  const task = await repository.updateStatus(id, status);
  if (!task) throw notFound();
  return task;
}

export async function remove(id: string) {
  if (!(await repository.softDelete(id))) throw notFound();
}
