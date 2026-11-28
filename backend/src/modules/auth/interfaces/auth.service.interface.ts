import type { LoginInput, RegisterInput } from "../auth.validation.js";

export interface AuthUserResponse {
    id: string;
    name: string;
    email: string;
    phone?: string;
    role: string;
}

export interface LoginResponse {
    user: AuthUserResponse;
    accessToken: string;
}

export interface IAuthService {
    register(data: RegisterInput): Promise<AuthUserResponse>;

    login(data: LoginInput): Promise<LoginResponse>;
}