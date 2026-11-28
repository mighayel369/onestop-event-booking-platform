import type { RegisterInput } from "../auth.validation.js";

export interface AuthUserRecord {
    id: string;
    name: string;
    email: string;
    phone?: string;
    role: string;
    isBlocked: boolean;
}

export interface AuthUserWithPassword extends AuthUserRecord {
    password: string;
}

export interface IAuthRepository {
    findByEmail(email: string): Promise<AuthUserRecord | null>;

    findByEmailWithPassword(
        email: string
    ): Promise<AuthUserWithPassword | null>;

    findById(id: string): Promise<AuthUserRecord | null>;

    createUser(data: RegisterInput): Promise<AuthUserRecord>;
}