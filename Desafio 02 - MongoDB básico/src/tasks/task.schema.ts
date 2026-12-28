import { z } from 'zod';
import { taskStatuses } from './task.model.js';

z.config(z.locales.ptBR());

const tag = z.string().trim().toLowerCase().min(1).max(30);
const status = z.enum(taskStatuses);

// Transforma "a,b" da query string em ['a', 'b'].
const commaList = <T extends z.ZodType<unknown, string>>(item: T) =>
  z
    .string()
    .transform((value) => value.split(',').map((part) => part.trim()))
    .pipe(z.array(item).max(10));

export const createTaskSchema = z.strictObject({
  title: z.string().trim().min(2).max(120),
  description: z.string().trim().max(1000).optional(),
  status: status.default('pending'),
  tags: z
    .array(tag)
    .max(10)
    .default([])
    .transform((tags) => [...new Set(tags)]),
});

export const updateStatusSchema = z.strictObject({ status });

export const taskIdSchema = z.object({
  id: z.string().regex(/^[a-f\d]{24}$/i, 'id inválido'),
});

export const listTasksSchema = z.strictObject({
  status: commaList(status).optional(),
  tag: commaList(tag).optional(),
  title: z.string().trim().min(1).max(120).optional(),
});

export type CreateTaskInput = z.infer<typeof createTaskSchema>;
export type ListTasksQuery = z.infer<typeof listTasksSchema>;
