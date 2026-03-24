import { z } from 'zod';
import { BankModelSchema } from './bank.model';
import { InitialBalanceModelSchema } from './initialBalance.model';
import { BankAccountModelSchema } from './bankAccount.model';
import { TransactionItemSchema } from './rawTransaction.model';
import { dataTypes } from '../globals/dataTypes';

const BaseAccountViewSchema = BankAccountModelSchema.omit({ bankId: true, createdAt: true, updatedAt: true });
export type TBaseAccountView = z.infer<typeof BaseAccountViewSchema>;

export const BankAccountViewSchema = z.object({
    bank: BankModelSchema,
    account: BaseAccountViewSchema,
    balance: InitialBalanceModelSchema.omit({ createdAt: true, updatedAt: true }),
})

export const TransactionViewSchema = z.object({
    accountId: dataTypes.identifierSchema.id,
    currency: dataTypes.amountSchema.currency,
    transactions: z.array(TransactionItemSchema),
});

export const StatementViewSchema = z.object({
    accountId: dataTypes.identifierSchema.id,
    statementId: dataTypes.identifierSchema.id,
    currency: dataTypes.amountSchema.currency,
    month: dataTypes.dateTimeSchema.month,
    year: dataTypes.dateTimeSchema.year,
    transactionCount: z.number(),
    totalIn: dataTypes.amountSchema.decimalString,
    totalOut: dataTypes.amountSchema.decimalString,
});

export type TBankAccountView = z.infer<typeof BankAccountViewSchema>;
export type TTransactionView = z.infer<typeof TransactionViewSchema>;
export type TStatementView = z.infer<typeof StatementViewSchema>;