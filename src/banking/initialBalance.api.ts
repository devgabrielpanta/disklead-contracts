import { z } from 'zod';
import { PaginationQuerySchema } from '../globals/apiBase';
import { dataTypes } from '../globals/dataTypes';
import { InitialBalanceModelSchema, CreateInitialBalanceSchema } from './initialBalance.model';

// ==========================================
// ROTA: POST /initial-balances
// ==========================================
// Front envia
export const CreateInitialBalanceRequestSchema = CreateInitialBalanceSchema;

// Back devolve
export const CreateInitialBalanceResponseSchema = z.object({
    initialBalance: InitialBalanceModelSchema,
});

// ==========================================
// ROTA: GET /initial-balances
// ==========================================

export const ListInitialBalancesQuerySchema = PaginationQuerySchema.extend({
    accountId: dataTypes.identifierSchema.id.optional(),
});

export const ListInitialBalancesResponseSchema = z.object({
    data: z.array(InitialBalanceModelSchema),
    meta: z.object({
        total: z.number(),
        page: z.number(),
        totalPages: z.number()
    })
});

export type TListInitialBalancesQuery = z.infer<typeof ListInitialBalancesQuerySchema>;
export type TListInitialBalancesResponse = z.infer<typeof ListInitialBalancesResponseSchema>;
export type TCreateInitialBalanceRequest = z.infer<typeof CreateInitialBalanceRequestSchema>;
export type TCreateInitialBalanceResponse = z.infer<typeof CreateInitialBalanceResponseSchema>;
