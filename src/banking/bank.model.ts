import { z } from 'zod';
import { dataTypes } from '../globals/dataTypes';

export const BankModelSchema = z.object({
    id: dataTypes.identifierSchema.id,
    name: dataTypes.genericSchema.varchar(50),
    country: dataTypes.identifierSchema.country,
});

export type TBank = z.infer<typeof BankModelSchema>;