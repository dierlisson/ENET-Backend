import express from 'express';
import { isDatabaseUp } from './config/database.js';
import { menuRoutes } from './menu/menu.routes.js';
import { errorHandler, notFoundHandler } from './middlewares/error-handler.js';

export const app = express();

app.use(express.json());

app.get('/health', async (_req, res) => {
  const up = await isDatabaseUp();
  res.status(up ? 200 : 503).json({ status: up ? 'ok' : 'erro', database: up ? 'conectado' : 'indisponível' });
});

app.use('/menu', menuRoutes);
app.use(notFoundHandler);
app.use(errorHandler);
