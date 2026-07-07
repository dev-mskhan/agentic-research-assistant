import { Router } from "express";
import validateRequest from "../../shared/middlewares/validate.middleware.js";
import { SignUpSchema, LoginSchema } from "./auth.schema.js";
import { AuthController } from "./auth.controller.js";
import { optionalAuthMiddleware } from "../../shared/middlewares/auth.middleware.js";

const router = Router();

router.post("/signup", validateRequest(SignUpSchema), AuthController.signUp);
router.post("/login", validateRequest(LoginSchema), AuthController.login);
router.get("/me", optionalAuthMiddleware, AuthController.getCurrentUser);

export default router;
