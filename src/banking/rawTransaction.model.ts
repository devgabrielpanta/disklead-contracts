import { z } from 'zod';
import { dataTypes } from '../globals/dataTypes';

export const CreateTransactionSchema = z.object({
    statementId: dataTypes.identifierSchema.id,
    date: dataTypes.dateTimeSchema.dateOnly,
    description: dataTypes.genericSchema.varchar(20),
    type: dataTypes.accountingSchema.nature,
    value: dataTypes.amountSchema.decimalString,
    status: dataTypes.systemSchema.queueStatus.default("PENDING"),
});

export const TransactionModelSchema = CreateTransactionSchema.extend({
    id: dataTypes.identifierSchema.id,
    userId: dataTypes.identifierSchema.id,
    createdAt: dataTypes.dateTimeSchema.timestamp,
    updatedAt: dataTypes.dateTimeSchema.timestamp,
});

export const TransactionItemSchema = TransactionModelSchema.omit({ statementId: true, userId: true, createdAt: true, updatedAt: true }).extend({
    accountId: dataTypes.identifierSchema.id,
    currency: dataTypes.amountSchema.currency,
});

export type TCreateTransaction = z.infer<typeof CreateTransactionSchema>;
export type TTransactionModel = z.infer<typeof TransactionModelSchema>;
export type TTransactionItem = z.infer<typeof TransactionItemSchema>;