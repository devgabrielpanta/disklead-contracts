import { z } from 'zod';
import { dataTypes } from '../globals/dataTypes';

export const CreateInitialBalanceSchema = z.object({
    balance: dataTypes.amountSchema.decimalString,
    initialDate: dataTypes.dateTimeSchema.dateOnly,
});

export const InitialBalanceModelSchema = CreateInitialBalanceSchema.extend({
    id: dataTypes.identifierSchema.id,
    needsReview: dataTypes.genericSchema.boolean,
    createdAt: dataTypes.dateTimeSchema.timestamp,
    updatedAt: dataTypes.dateTimeSchema.timestamp,
});

export type TCreateInitialBalance = z.infer<typeof CreateInitialBalanceSchema>;
export type TInitialBalance = z.infer<typeof InitialBalanceModelSchema>;