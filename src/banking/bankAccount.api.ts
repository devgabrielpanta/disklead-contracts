import { z } from 'zod';
import { CreateBankAccountSchema, BankAccountModelSchema, UpdateBankAccountSchema } from './bankAccount.model';
import { PaginationQuerySchema } from '../globals/apiBase';
import { BankAccountViewSchema } from './banking.view';

// ==========================================
// ROTA: POST /banking/accounts
// ==========================================

// Front envia
export const CreateBankAccountRequestSchema = CreateBankAccountSchema;

// Back devolve
export const CreateBankAccountResponseSchema = z.object({
    bankAccount: BankAccountModelSchema,
});
export type TCreateBankAccountRequest = z.infer<typeof CreateBankAccountRequestSchema>;
export type TCreateBankAccountResponse = z.infer<typeof CreateBankAccountResponseSchema>;

// ==========================================
// ROTA: GET /banking/accounts/:accountId
// ==========================================
const GetBankAccountByIdSchema = z.object({
    data: BankAccountViewSchema
});
export type TGetBankAccountResponse = z.infer<typeof GetBankAccountByIdSchema>;

// ==========================================
// ROTA: PUT /banking/accounts/:accountId
// ==========================================
export const UpdateBankAccountRequestSchema = UpdateBankAccountSchema;
const UpdateBankAccountResponseSchema = z.object({
    success: z.boolean(),
});
export type TUpdateBankAccountRequest = z.infer<typeof UpdateBankAccountRequestSchema>;
export type TUpdateBankAccountResponse = z.infer<typeof UpdateBankAccountResponseSchema>;

// ==========================================
// ROTA: GET /banking/accounts
// ==========================================

const ListBankAccountsQuery = PaginationQuerySchema;

// Back devolve a lista
export const ListBankAccountsResponseSchema = z.object({
    data: z.array(BankAccountViewSchema)
});

export type TListBankAccountsResponse = z.infer<typeof ListBankAccountsResponseSchema>;
export type TListBankAccountsQuery = z.infer<typeof ListBankAccountsQuery>;