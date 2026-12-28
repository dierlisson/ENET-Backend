import { app } from './app.js';
import { env } from './config/env.js';
import { client } from './database/mongo.js';

try {
  await client.connect();
} catch (error) {
  console.error('Não foi possível conectar ao MongoDB. Confira o MONGODB_URI no .env e se o serviço está rodando.');
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
}

app.listen(env.PORT, (error) => {
  if (error) throw error;
  console.log(`API rodando em http://localhost:${env.PORT}`);
});
