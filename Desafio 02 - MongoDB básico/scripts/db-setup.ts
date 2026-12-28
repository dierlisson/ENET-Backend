// Cria os índices da coleção e, se ela estiver vazia, insere tarefas de exemplo.
import { env } from '../src/config/env.js';
import { client } from '../src/database/mongo.js';
import type { Task } from '../src/tasks/task.model.js';
import { tasks } from '../src/tasks/task.repository.js';

const task = (
  title: string,
  status: Task['status'],
  tags: string[],
  description?: string,
): Task => ({ title, status, tags, ...(description ? { description } : {}), createdAt: new Date() });

try {
  await tasks.createIndexes([
    { key: { status: 1, createdAt: -1 } },
    { key: { tags: 1, createdAt: -1 } },
  ]);

  if ((await tasks.estimatedDocumentCount()) === 0) {
    await tasks.insertMany([
      task('Moer café para o turno da manhã', 'done', ['balcao', 'cafe']),
      task('Repor leite e chantilly', 'pending', ['estoque'], 'Conferir a validade antes de guardar'),
      task('Assar os pães de queijo', 'in_progress', ['cozinha']),
      task('Limpar a máquina de espresso', 'pending', ['limpeza', 'cafe']),
      task('Encomendar embalagens para viagem', 'pending', ['estoque', 'compras']),
    ]);
    console.log('Tarefas de exemplo inseridas.');
  }

  console.log(`Banco "${env.MONGODB_DB}" pronto.`);
} finally {
  await client.close();
}
