import type { ErrorRequestHandler, RequestHandler } from 'express';
import { z } from 'zod';
import { AppError } from '../errors/app-error.js';

export const notFoundHandler: RequestHandler = (req, res) => {
  res.status(404).json({ error: { message: `Rota não encontrada: ${req.method} ${req.path}` } });
};

// Todas as respostas de erro saem no mesmo formato: { error: { message, details? } }
export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof z.ZodError) {
    const details = error.issues.map((issue) => ({
      field: issue.path.join('.'),
      message: issue.message,
    }));
    res.status(400).json({ error: { message: 'Dados inválidos', details } });
    return;
  }

  if (error instanceof AppError) {
    res.status(error.status).json({ error: { message: error.message } });
    return;
  }

  // Erros do leitor de JSON do Express (corpo malformado, grande demais etc.)
  if (error?.type && error.status >= 400 && error.status < 500) {
    res.status(error.status).json({ error: { message: 'Corpo da requisição inválido' } });
    return;
  }

  // Erros de banco e inesperados: o detalhe fica só no log do servidor.
  console.error(error);
  res.status(500).json({ error: { message: 'Erro interno do servidor' } });
};
