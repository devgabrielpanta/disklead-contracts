import { z } from 'zod';
import { BankModelSchema } from './bank.model';
import { PaginationQuerySchema } from '../globals/apiBase';
import { dataTypes } from '../globals/dataTypes';

// ==========================================
// ROTA: GET /banks
// ==========================================

// O Front-end pode pesquisar por nome ou filtrar por país
export const ListBanksQuerySchema = z.object({
    search: dataTypes.genericSchema.varchar(50).optional(),
    country: z.string().transform((val) => val.split(',')).optional(),
});

// O Back-end devolve a lista de bancos paginada
export const ListBanksResponseSchema = z.object({
    data: z.array(BankModelSchema),
    meta: z.object({
        total: z.number(),
        page: z.number(),
        totalPages: z.number()
    })
});

export type TListBanksQuery = z.input<typeof ListBanksQuerySchema>;
export type TListBanksResponse = z.infer<typeof ListBanksResponseSchema>;