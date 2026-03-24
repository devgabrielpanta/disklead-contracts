import { z } from 'zod';
import { UserCredentialsSchema, CreateUserSchema } from './user.model';

// ==========================================
// ROTA: POST /auth/signup
// ==========================================

// Request Body (Front envia, Back valida)
export const SignupRequestSchema = CreateUserSchema;

// Response Body (Back envia, Front valida/tipa)
export const SignupResponseSchema = z.object({
    user: UserCredentialsSchema,
});

export type TSignupRequest = z.infer<typeof SignupRequestSchema>;
export type TSignupResponse = z.infer<typeof SignupResponseSchema>;