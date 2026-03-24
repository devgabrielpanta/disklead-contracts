import { z } from 'zod';
import { PaginationQuerySchema } from '../globals/apiBase';
import { CreateTransactionSchema, TransactionItemSchema, TransactionModelSchema } from './rawTransaction.model';

// ==========================================
// ROTA: POST /transactions
// ==========================================

// Request
export const CreateTransactionRequestSchema = CreateTransactionSchema;

// Response
export const CreateTransactionResponseSchema = z.object({
    transaction: TransactionModelSchema,
});


// ==========================================
// ROTA: GET /transactions
// ==========================================

// Request
export const ListTransactionsQuerySchema = PaginationQuerySchema.extend({
    // Recebe "1,2,3" do front-end e entrega [1, 2, 3] para o Controller
    accountIds: z.string()
        .transform((val) => val.split(',').map(Number))
        .optional(),

    // Coage as strings da query URL para números
    statementId: z.coerce.number().optional(),
    month: z.coerce.number().optional(),
    year: z.coerce.number().optional(),
});

// Response
export const ListTransactionsResponseSchema = z.object({
    data: z.array(TransactionItemSchema),
    meta: z.object({
        total: z.number(),
        page: z.number(),
        totalPages: z.number()
    })
});

export type TCreateTransactionRequest = z.infer<typeof CreateTransactionRequestSchema>;
export type TCreateTransactionResponse = z.infer<typeof CreateTransactionResponseSchema>;
export type TListTransactionsResponse = z.infer<typeof ListTransactionsResponseSchema>;
export type TListTransactionsQuery = z.infer<typeof ListTransactionsQuerySchema>;
export type TListTransactionsQueryParsed = z.infer<typeof ListTransactionsQuerySchema>;