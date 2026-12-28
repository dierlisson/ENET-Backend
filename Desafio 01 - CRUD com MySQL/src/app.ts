import express from 'express';
import { errorHandler, notFoundHandler } from './middlewares/error-handler.js';
import { productRoutes } from './products/product.routes.js';

export const app = express();

app.use(express.json());
app.use('/products', productRoutes);
app.use(notFoundHandler);
app.use(errorHandler);
