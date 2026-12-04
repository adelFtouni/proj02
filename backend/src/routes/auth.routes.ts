import { Router } from "express";
import { AuthController } from "../controllers/AuthController";
import { AuthMiddleware } from "../middleware/AuthMiddleware";
import { authRateLimiter } from "../config/rateLimiter";
export function createAuthRouter(
    authController: AuthController,
    authMiddleware: AuthMiddleware
): Router {

    const router = Router();

   router.post(
    "/signup",
    authRateLimiter,
    authController.signup
);

router.post(
    "/signin",
    authRateLimiter,
    authController.signin
);

    router.get(
        "/me",
        authMiddleware.authenticate,
        authController.me
    );

    return router;
}