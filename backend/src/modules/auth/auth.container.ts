import { AuthRepository } from "./auth.repository.js";
import { AuthService } from "./auth.service.js";
import { AuthController } from "./auth.controller.js";

import { authenticate as createAuthenticate } from "../../middlewares/authenticate.js";

const authRepository = new AuthRepository();

const authService = new AuthService(authRepository);

export const authController = new AuthController(authService);

export const authenticate = createAuthenticate(authRepository);