import { app } from './app.js';
import { client } from './config/database.js';
import { env } from './config/env.js';

try {
  await client.connect();
} catch (error) {
  console.error(`Não foi possível conectar ao MongoDB: ${(error as Error).message}`);
  process.exit(1);
}

const server = app.listen(env.PORT, (error) => {
  if (error) throw error;
  console.log(`API rodando em http://localhost:${env.PORT}`);
});

// No container o Node é o processo principal: sem isto o "docker stop" espera 10s e mata o processo
for (const signal of ['SIGINT', 'SIGTERM'] as const) {
  process.once(signal, () => {
    server.close(async () => {
      await client.close();
      process.exit(0);
    });
  });
}
