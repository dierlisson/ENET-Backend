import type { ObjectId } from 'mongodb';

export const taskStatuses = ['pending', 'in_progress', 'done'] as const;

export type TaskStatus = (typeof taskStatuses)[number];

// Formato do documento guardado na coleção "tasks".
export interface Task {
  _id?: ObjectId;
  title: string;
  description?: string;
  status: TaskStatus;
  tags: string[];
  createdAt: Date;
  // Só existe em tarefas removidas (soft delete).
  deletedAt?: Date;
}
