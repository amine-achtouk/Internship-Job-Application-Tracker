import { Router } from "express";
import authController from "../controllers/authController.js";
import limiters from "../config/rateLimit.js";
import { validate } from "../middlewares/validate.middleware.js";
import { registerSchema, loginSchema } from "../validations/auth.validation.js";

const router = Router();

router.post("/register", limiters.authLimiter, validate(registerSchema), authController.registerUser);

router.post("/login", limiters.authLimiter, validate(loginSchema), authController.loginUser);

router.post("/refresh", authController.refreshToken);

export default router;