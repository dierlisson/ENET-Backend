import { Router } from 'express';
import * as controller from './task.controller.js';

export const taskRoutes = Router();

taskRoutes.get('/', controller.list);
taskRoutes.post('/', controller.create);
taskRoutes.patch('/:id/status', controller.updateStatus);
taskRoutes.delete('/:id', controller.remove);
