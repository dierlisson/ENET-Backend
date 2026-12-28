import { z } from 'zod';

export const categories = ['cafe', 'bebida', 'doce', 'salgado'] as const;

z.config(z.locales.ptBR());

export const productBodySchema = z.strictObject({
  name: z.string().trim().min(2).max(120),
  category: z.enum(categories),
  price: z.number().positive().max(99999999.99).multipleOf(0.01),
  stock: z.number().int().min(0).max(1_000_000),
});

export const productIdSchema = z.object({
  id: z.coerce.number().int().positive(),
});

export const listProductsSchema = z.object({
  page: z.coerce.number().int().min(1).max(100_000).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(10),
  name: z.string().trim().min(1).max(120).optional(),
  category: z.enum(categories).optional(),
  sort: z.enum(['price_asc', 'price_desc']).optional(),
});

export type ProductInput = z.infer<typeof productBodySchema>;
export type ListProductsQuery = z.infer<typeof listProductsSchema>;

export interface Product extends ProductInput {
  id: number;
  created_at: Date;
}
