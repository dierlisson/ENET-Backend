import { AppError } from '../errors/app-error.js';
import * as repository from './product.repository.js';
import type { ListProductsQuery, ProductInput } from './product.schema.js';

const notFound = () => new AppError(404, 'Produto não encontrado');

export async function list(query: ListProductsQuery) {
  const { rows, total } = await repository.findAll(query);
  const { page, limit } = query;
  return { data: rows, meta: { page, limit, total, totalPages: Math.ceil(total / limit) } };
}

export async function get(id: number) {
  const product = await repository.findById(id);
  if (!product) throw notFound();
  return product;
}

export async function create(input: ProductInput) {
  const id = await repository.create(input);
  return get(id);
}

export async function update(id: number, input: ProductInput) {
  if (!(await repository.update(id, input))) throw notFound();
  return get(id);
}

export async function remove(id: number) {
  if (!(await repository.remove(id))) throw notFound();
}
