import { z } from 'zod';

const schema = z.object({
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
  MONGODB_URI: z.string({ error: 'defina MONGODB_URI' }).min(1, 'defina MONGODB_URI'),
  MONGODB_DB: z.string().min(1).default('enet_desafio04'),
});

const result = schema.safeParse(process.env);

if (!result.success) {
  const problems = result.error.issues.map((issue) => `${issue.path.join('.')}: ${issue.message}`);
  console.error(`Variáveis de ambiente inválidas:\n- ${problems.join('\n- ')}`);
  process.exit(1);
}

export const env = result.data;
