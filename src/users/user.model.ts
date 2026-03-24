import { z } from 'zod';
import { dataTypes } from '../globals/dataTypes';

// =========================================================================
//                              User
// =========================================================================
export const CreateUserSchema = z.object({
    name: z.string().min(1, "O nome é obrigatório"),
    email: dataTypes.identifierSchema.email,
    password: dataTypes.identifierSchema.password,
});

export const UserCredentialsSchema = CreateUserSchema.omit({ password: true }).extend({
    uuid: dataTypes.identifierSchema.uuid,
});

export const UserModelSchema = UserCredentialsSchema.extend({
    id: dataTypes.identifierSchema.id,
    uuid: dataTypes.identifierSchema.uuid,
    createdAt: dataTypes.dateTimeSchema.timestamp,
    updatedAt: dataTypes.dateTimeSchema.timestamp,
});

export type TCreateUser = z.infer<typeof CreateUserSchema>;
export type TUserCredentials = z.infer<typeof UserCredentialsSchema>;
export type TUser = z.infer<typeof UserModelSchema>;