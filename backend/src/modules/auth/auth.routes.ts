import { Router } from "express";

import { authController } from "./auth.container.js";

import { authenticate } from "./auth.container.js";

const router = Router();

router.post("/register", authController.register);

router.post("/login", authController.login);

router.get("/me", authenticate, authController.getMe);

export default router;