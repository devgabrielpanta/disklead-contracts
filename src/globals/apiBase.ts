import { z } from 'zod';

// Padrão de paginação (útil para GETs futuros)
export const PaginationQuerySchema = z.object({
    page: z.coerce.number().int().positive().default(1),
    limit: z.coerce.number().int().positive().max(100).default(20),
});

// Padrão de Erro (Baseado no seu AppError / sendError)
export const ApiErrorResponseSchema = z.object({
    status: z.string().default("error"),
    message: z.string(),
});