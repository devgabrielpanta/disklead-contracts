import { z } from 'zod';

const countryCodeSchema = z.enum(["PT", "BR", "US", "DE", "FR", "IT", "ES", "CN", "JP", "IN"]);

const identifierSchema = {
    id: z.number().int().positive(),
    email: z.email("Formato de e-mail inválido"),
    uuid: z.string().min(20, "UID inválido"),
    password: z.string().min(6, "A senha deve ter no mínimo 6 caracteres"),
    country: countryCodeSchema
}

const amountSchema = {
    currency: z.enum(["BRL", "EUR", "USD"]),
    decimalString: z.string().regex(/^\d+(\.\d{1,4})?$/, "Deve ser um valor decimal válido com até 4 casas")
}

const dateTimeSchema = {
    dateOnly: z.iso.date("A data deve estar no formato YYYY-MM-DD"),
    timestamp: z.iso.datetime("Deve ser um timestamp ISO 8601 válido"),
    year: z.number().int().min(2020).max(2100),
    month: z.number().int().min(1).max(12),
}

const genericSchema = {
    varchar: (max: number) => z.string().max(max, `Máximo de ${max} caracteres`),
    boolean: z.boolean()
}

const accountingSchema = {
    nature: z.enum(["DEBIT", "CREDIT"]),

}

const systemSchema = {
    queueStatus: z.enum(["PENDING", "PROCESSING", "COMPLETED", "FAILED", "CANCELED"]),
}


export const dataTypes = {
    identifierSchema,
    amountSchema,
    accountingSchema,
    systemSchema,
    dateTimeSchema,
    genericSchema
};

export type TId = z.infer<typeof identifierSchema.id>;
export type TCurrency = z.infer<typeof amountSchema.currency>;
export type TCountryCode = z.infer<typeof identifierSchema.country>;
export type TDateOnly = z.infer<typeof dateTimeSchema.dateOnly>;
export type TAccountingNature = z.infer<typeof accountingSchema.nature>;
export type TQueueStatus = z.infer<typeof systemSchema.queueStatus>;