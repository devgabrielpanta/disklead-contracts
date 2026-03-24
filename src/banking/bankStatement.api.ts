import { z } from 'zod';
import { dataTypes } from '../globals/dataTypes';
import { StatementViewSchema } from './banking.view';

// ==========================================
// ROTA: GET /banking/statements
// ==========================================

export const ListStatementsQuerySchema = z.object({
    accountId: dataTypes.identifierSchema.id,
    year: dataTypes.dateTimeSchema.year,
    month: dataTypes.dateTimeSchema.month.optional(),
});

export const ListStatementsResponseSchema = z.object({
    data: z.array(StatementViewSchema),
});

// ==========================================
// ROTA: POST /banking/statements/upload
// ==========================================
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_TYPES = ["text/csv", "application/vnd.ms-excel"];

export const UploadStatementFormSchema = z.object({
    accountId: z.coerce.number().int().positive(),
    year: z.coerce.number().int().positive(),
    month: z.coerce.number().int().min(1).max(12),

    // Validando o arquivo no formato FormData
    file: z.instanceof(File, { message: "O arquivo é obrigatório" })
        .refine((file) => file.size <= MAX_FILE_SIZE, `O tamanho máximo é 5MB.`)
        .refine(
            (file) => ACCEPTED_TYPES.includes(file.type),
            "Apenas arquivos .csv são aceitos."
        ),
});

export const UploadStatementSuccessSchema = z.object({
    statement: StatementViewSchema,
    uploadSummary: z.object({
        totalParsed: z.coerce.number().int().nonnegative(),
        filteredForPeriod: z.coerce.number().int().nonnegative(),
        newTransactions: z.coerce.number().int().nonnegative(),
        preservedFromPrevious: z.coerce.number().int().nonnegative(),
    })
});

export const UploadStatementErrorSchema = z.object({
    message: z.string(),
});

export const UploadStatementResponseSchema = z.union([
    UploadStatementSuccessSchema,
    UploadStatementErrorSchema
]);

export type TListStatementsQuery = z.infer<typeof ListStatementsQuerySchema>;
export type TListStatementsResponse = z.infer<typeof ListStatementsResponseSchema>;
export type TUploadStatementBody = z.infer<typeof UploadStatementFormSchema>;
export type UploadStatementSuccess = z.infer<typeof UploadStatementSuccessSchema>;
export type UploadStatementError = z.infer<typeof UploadStatementErrorSchema>;
export type UploadStatementResponse = z.infer<typeof UploadStatementResponseSchema>;