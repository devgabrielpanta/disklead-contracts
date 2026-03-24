import { z } from 'zod';
import { dataTypes } from '../globals/dataTypes';
import { CreateInitialBalanceSchema, InitialBalanceModelSchema } from './initialBalance.model';

// =========================================================================
//                              BankAccount
// =========================================================================
export const CreateBankAccountSchema = z.object({
    bankId: dataTypes.identifierSchema.id,
    title: dataTypes.genericSchema.varchar(40),
    accountNumber: dataTypes.genericSchema.varchar(30),
    currency: dataTypes.amountSchema.currency,
    initialBalance: CreateInitialBalanceSchema
});

export const BankAccountModelSchema = CreateBankAccountSchema.omit({ initialBalance: true }).extend({
    id: dataTypes.identifierSchema.id,
    createdAt: dataTypes.dateTimeSchema.timestamp,
    updatedAt: dataTypes.dateTimeSchema.timestamp,
});

export const UpdateBankAccountSchema = BankAccountModelSchema.omit({ createdAt: true, updatedAt: true }).extend({
    initialBalance: CreateInitialBalanceSchema
});

export type TCreateBankAccount = z.infer<typeof CreateBankAccountSchema>;
export type TBankAccount = z.infer<typeof BankAccountModelSchema>;
export type TUpdateBankAccount = z.infer<typeof UpdateBankAccountSchema>;
