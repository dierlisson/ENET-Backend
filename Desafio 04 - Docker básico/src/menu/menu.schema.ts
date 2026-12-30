import { z } from 'zod';

z.config(z.locales.pt());

const category = z.enum(['bebida', 'doce', 'salgado'], {
  error: 'category deve ser bebida, doce ou salgado',
});

const fields = {
  name: z
    .string({ error: 'name é obrigatório' })
    .trim()
    .min(2, 'name deve ter de 2 a 80 caracteres')
    .max(80, 'name deve ter de 2 a 80 caracteres'),
  description: z.string().trim().max(200, 'description deve ter no máximo 200 caracteres'),
  category,
  priceInCents: z
    .number({ error: 'priceInCents é obrigatório e deve ser um número' })
    .int('priceInCents deve ser um inteiro, em centavos')
    .positive('priceInCents deve ser maior que zero'),
  available: z.boolean({ error: 'available deve ser true ou false' }),
};

export const createItemSchema = z.strictObject({
  ...fields,
  description: fields.description.default(''),
  available: fields.available.default(true),
});

export const updateItemSchema = z
  .strictObject(fields)
  .partial()
  .refine((data) => Object.keys(data).length > 0, 'envie ao menos um campo para atualizar');

export const listQuerySchema = z.strictObject({
  category: category.optional(),
  available: z
    .enum(['true', 'false'], { error: 'available deve ser true ou false' })
    .transform((value) => value === 'true')
    .optional(),
});

export type CreateItemInput = z.infer<typeof createItemSchema>;
export type UpdateItemInput = z.infer<typeof updateItemSchema>;
export type ListQuery = z.infer<typeof listQuerySchema>;
