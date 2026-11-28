import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

import { env } from "../config/env.js";
import { AppError } from "../shared/errors/AppError.js";

import { HttpStatus } from "../shared/constants/status_code.js";
import { ERROR_MESSAGES } from "../shared/constants/error_messages.js";

import type { IAuthRepository } from "../modules/auth/interfaces/auth.repository.interface.js";

export const authenticate = (
  authRepository: IAuthRepository
) => {
  return async (
    req: Request,
    _res: Response,
    next: NextFunction
  ): Promise<void> => {
    const authorization = req.headers.authorization;

    if (!authorization || !authorization.startsWith("Bearer ")) {
      throw new AppError(
        ERROR_MESSAGES.AUTHENTICATION_TOKEN_REQUIRED,
        HttpStatus.UNAUTHORIZED
      );
    }

    const token = authorization.split(" ")[1];
    console.log(token)
    if (!token) {
      throw new AppError(
        ERROR_MESSAGES.INVALID_AUTHENTICATION_TOKEN,
        HttpStatus.UNAUTHORIZED
      );
    }

    let userId: string;

    try {
      const verified = jwt.verify(token, env.JWT_SECRET);

      if (
        typeof verified === "string" ||
        typeof verified.sub !== "string" ||
        (verified.role !== "user" && verified.role !== "admin")
      ) {
        throw new Error(ERROR_MESSAGES.TOKEN_INVALID);
      }

      userId = verified.sub;
    } catch {
      throw new AppError(
        ERROR_MESSAGES.INVALID_OR_EXPIRED_TOKEN,
        HttpStatus.UNAUTHORIZED
      );
    }

    const user = await authRepository.findById(userId);
    console.log(user)
    if (!user) {
      throw new AppError(
        ERROR_MESSAGES.USER_ACCOUNT_NOT_FOUND,
        HttpStatus.UNAUTHORIZED
      );
    }

    if (user.isBlocked) {
      throw new AppError(
        ERROR_MESSAGES.ACCOUNT_BLOCKED,
        HttpStatus.FORBIDDEN
      );
    }
    console.log(user)
    req.user = {
      id: user.id,
      email: user.email,
      role: user.role,
    };

    next();
  };
};