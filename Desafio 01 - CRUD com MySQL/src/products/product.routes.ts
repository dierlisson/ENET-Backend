import { Router } from 'express';
import * as controller from './product.controller.js';

export const productRoutes = Router();

productRoutes.get('/', controller.list);
productRoutes.get('/:id', controller.get);
productRoutes.post('/', controller.create);
productRoutes.put('/:id', controller.update);
productRoutes.delete('/:id', controller.remove);
