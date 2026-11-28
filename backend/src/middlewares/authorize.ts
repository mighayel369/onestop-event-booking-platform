import type { Request, Response, NextFunction } from "express";

import type { UserRole } from "../modules/users/user.model.js";

import { AppError } from "../shared/errors/AppError.js";
import { HttpStatus } from "../shared/constants/status_code.js";
import { ERROR_MESSAGES } from "../shared/constants/error_messages.js";

export const authorize = (...allowedRoles: UserRole[]) => {
    return (
        req: Request,
        _res: Response,
        next: NextFunction
    ): void => {
        console.log('req arrived')
        if (!req.user) {
            throw new AppError(
                ERROR_MESSAGES.AUTHENTICATION_REQUIRED,
                HttpStatus.UNAUTHORIZED
            );
        }

        if (!allowedRoles.includes(req.user.role)) {
            throw new AppError(
                ERROR_MESSAGES.ACCESS_FORBIDDEN,
                HttpStatus.FORBIDDEN
            );
        }

        next();
    };
};