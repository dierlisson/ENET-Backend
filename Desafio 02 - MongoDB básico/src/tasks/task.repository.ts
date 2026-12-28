import { ObjectId, type Filter } from 'mongodb';
import { db } from '../database/mongo.js';
import type { Task, TaskStatus } from './task.model.js';
import type { ListTasksQuery } from './task.schema.js';

export const tasks = db.collection<Task>('tasks');

// Só documentos sem o campo deletedAt, ou seja, os não removidos.
const active = (id: string): Filter<Task> => ({ _id: new ObjectId(id), deletedAt: { $exists: false } });

// Sem isto, caracteres como "." ou "(" digitados na busca seriam lidos como regex.
const escapeRegex = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export function buildFilter({ status, tag, title }: ListTasksQuery): Filter<Task> {
  const filter: Filter<Task> = { deletedAt: { $exists: false } };

  if (status) filter.status = status.length === 1 ? { $eq: status[0]! } : { $in: status };
  if (tag) filter.tags = { $in: tag };
  if (title) filter.title = { $regex: escapeRegex(title), $options: 'i' };

  return filter;
}

export function findAll(query: ListTasksQuery) {
  return tasks.find(buildFilter(query)).sort({ createdAt: -1, _id: -1 }).toArray();
}

export async function create(task: Task) {
  const { insertedId } = await tasks.insertOne(task);
  return { ...task, _id: insertedId };
}

export function updateStatus(id: string, status: TaskStatus) {
  return tasks.findOneAndUpdate(active(id), { $set: { status } }, { returnDocument: 'after' });
}

export async function softDelete(id: string) {
  const { matchedCount } = await tasks.updateOne(active(id), { $set: { deletedAt: new Date() } });
  return matchedCount > 0;
}
