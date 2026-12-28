import express from 'express';
import { errorHandler, notFoundHandler } from './middlewares/error-handler.js';
import { taskRoutes } from './tasks/task.routes.js';

export const app = express();

app.use(express.json());
app.use('/tasks', taskRoutes);
app.use(notFoundHandler);
app.use(errorHandler);
