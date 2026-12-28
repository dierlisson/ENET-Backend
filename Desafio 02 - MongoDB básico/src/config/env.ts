import { z } from 'zod';

const schema = z.object({
  PORT: z.coerce.number().int().positive().default(3000),
  MONGODB_URI: z.string().regex(/^mongodb(\+srv)?:\/\//, 'deve começar com mongodb:// ou mongodb+srv://'),
  MONGODB_DB: z.string().regex(/^[\w-]+$/, 'use apenas letras, números, _ e -'),
});

const result = schema.safeParse(process.env);

if (!result.success) {
  console.error('Variáveis de ambiente inválidas. Confira o arquivo .env:');
  for (const issue of result.error.issues) {
    console.error(`- ${issue.path.join('.')}: ${issue.message}`);
  }
  process.exit(1);
}

export const env = result.data;
