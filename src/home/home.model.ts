import { z } from "zod";
import { TransactionItemSchema } from "../banking/rawTransaction.model";
import { dataTypes } from "../globals/dataTypes";

export const HomeViewDataSchema = z.object({
    userName: z.string(),
    preferedCurrency: dataTypes.amountSchema.currency,
    balance: z.string(),
    income: z.string(),
    expenses: z.string(),
    totalTransactions: z.number().int().nonnegative(),
    recentTransactions: z.array(TransactionItemSchema),
});

export type THomeViewData = z.infer<typeof HomeViewDataSchema>;