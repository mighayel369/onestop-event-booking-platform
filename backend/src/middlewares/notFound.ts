import type { Request, Response, NextFunction } from "express";

import { AppError } from "../shared/errors/AppError.js";

import { HttpStatus } from "../shared/constants/status_code.js";
import { ERROR_MESSAGES } from "../shared/constants/error_messages.js";

export const notFound = (
    req: Request,
    _res: Response,
    next: NextFunction
): void => {
    next(
        new AppError(
            `${ERROR_MESSAGES.ROUTE_NOT_FOUND}: ${req.originalUrl}`,
            HttpStatus.NOT_FOUND
        )
    );
};