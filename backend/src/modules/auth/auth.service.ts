
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import type { SignOptions } from "jsonwebtoken";

import { env } from "../../config/env.js";
import { AppError } from "../../shared/errors/AppError.js";
import { HttpStatus } from "../../shared/constants/status_code.js";
import { ERROR_MESSAGES } from "../../shared/constants/error_messages.js";

import type {
    IAuthRepository,
} from "./interfaces/auth.repository.interface.js";

import type {
    IAuthService,
    AuthUserResponse,
    LoginResponse,
} from "./interfaces/auth.service.interface.js";

import type {
    RegisterInput,
    LoginInput,
} from "./auth.validation.js";

export class AuthService implements IAuthService {

    constructor(
        private readonly authRepository: IAuthRepository
    ) { }

    async register(data: RegisterInput): Promise<AuthUserResponse> {

        const existingUser = await this.authRepository.findByEmail(
            data.email
        );

        if (existingUser) {
            throw new AppError(
                ERROR_MESSAGES.EMAIL_ALREADY_REGISTERED,
                HttpStatus.CONFLICT
            );
        }

        const hashedPassword = await bcrypt.hash(data.password, 12);

        const user = await this.authRepository.createUser({
            ...data,
            password: hashedPassword,
        });

        return {
            id: user.id,
            name: user.name,
            email: user.email,
            ...(user.phone !== undefined && { phone: user.phone }),
            role: user.role,
        };
    }

    async login(data: LoginInput): Promise<LoginResponse> {

        const user = await this.authRepository.findByEmailWithPassword(
            data.email
        );

        if (!user) {
            throw new AppError(
                ERROR_MESSAGES.INVALID_EMAIL_OR_PASSWORD,
                HttpStatus.UNAUTHORIZED
            );
        }

        const isPasswordValid = await bcrypt.compare(
            data.password,
            user.password
        );

        if (!isPasswordValid) {
            throw new AppError(
                ERROR_MESSAGES.INVALID_EMAIL_OR_PASSWORD,
                HttpStatus.UNAUTHORIZED
            );
        }

        if (user.isBlocked) {
            throw new AppError(
                ERROR_MESSAGES.ACCOUNT_BLOCKED,
                HttpStatus.FORBIDDEN
            );
        }

        const expiresIn: NonNullable<SignOptions["expiresIn"]> =
            env.ACCESS_TOKEN_EXPIRES_IN as NonNullable<
                SignOptions["expiresIn"]
            >;
        console.log(user)
        const token = jwt.sign(
            { role: user.role },
            env.JWT_SECRET,
            {
                subject: user.id,
                expiresIn,
            }
        );
        console.log(expiresIn)
        return {
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                ...(user.phone !== undefined && { phone: user.phone }),
                role: user.role,
            },
            accessToken: token,
        };
    }
}
