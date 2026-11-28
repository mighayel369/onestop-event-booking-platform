
import type { Request, Response } from "express";

import { AppError } from "../../shared/errors/AppError.js";
import { HttpStatus } from "../../shared/constants/status_code.js";
import { ERROR_MESSAGES } from "../../shared/constants/error_messages.js";

import { registerSchema, loginSchema } from "./auth.validation.js";

import type { IAuthService } from "./interfaces/auth.service.interface.js";

export class AuthController {

    constructor(
        private readonly authService: IAuthService
    ) { }

    register = async (req: Request, res: Response): Promise<void> => {

        const validatedData = registerSchema.parse(req.body);

        const user = await this.authService.register(validatedData);

        res.status(HttpStatus.CREATED).json({
            success: true,
            message: ERROR_MESSAGES.REGISTRATION_SUCCESS,
            data: user,
        });
    };

    login = async (req: Request, res: Response): Promise<void> => {

        const validatedData = loginSchema.parse(req.body);

        const result = await this.authService.login(validatedData);

        res.status(HttpStatus.OK).json({
            success: true,
            message: ERROR_MESSAGES.LOGIN_SUCCESS,
            data: result,
        });
    };

    getMe = async (req: Request, res: Response): Promise<void> => {

        if (!req.user) {
            throw new AppError(
                ERROR_MESSAGES.AUTHENTICATION_REQUIRED,
                HttpStatus.UNAUTHORIZED
            );
        }
        console.log(req.user)
        res.status(HttpStatus.OK).json({
            success: true,
            message: ERROR_MESSAGES.USER_DETAILS_FETCHED,
            data: req.user,
        });
    };
}
