import { Request, Response, NextFunction } from "express";
import { z } from "zod";
import { AuthService } from "../services/AuthService";

const signupSchema = z.object({
    fullName: z.string().trim().min(2).max(100),
    email: z.string().trim().email().max(255),
    password: z.string().min(8).refine(
        value => Buffer.byteLength(value, "utf8") <= 72,
        "Password must not exceed 72 bytes"
    )
});

const signinSchema = z.object({
    email: z.string().trim().email(),
    password: z.string().min(1)
});

export class AuthController {

    constructor(
        private readonly authService: AuthService
    ) {}

    signup = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> => {

        const validation = signupSchema.safeParse(req.body);

        if (!validation.success) {
            res.status(400).json({
                message: "Validation failed",
                errors: validation.error.flatten()
            });
            return;
        }

        try {
            const result = await this.authService.signup(
                validation.data
            );

            res.status(201).json({
                message: "Account created successfully",
                data: result
            });

        } catch (error) {
            next(error);
        }
    };

    signin = async (
        req: Request,
        res: Response,
        next: NextFunction
    ): Promise<void> => {

        const validation = signinSchema.safeParse(req.body);

        if (!validation.success) {
            res.status(400).json({
                message: "Validation failed",
                errors: validation.error.flatten()
            });
            return;
        }

        try {
            const result = await this.authService.signin(
                validation.data
            );

            res.status(200).json({
                message: "Login successful",
                data: result
            });

        } catch (error) {
            next(error);
        }
    };
    me = async (
    req: Request,
    res: Response,
    next: NextFunction
): Promise<void> => {

    try {
        const userId = req.user?.userId;

        if (!userId) {
            res.status(401).json({
                message: "Authentication required"
            });
            return;
        }

        const user = await this.authService.getCurrentUser(userId);

        if (!user) {
            res.status(401).json({
                message: "User account no longer exists"
            });
            return;
        }

        res.status(200).json({
            message: "Authenticated user retrieved",
            data: user
        });

    } catch (error) {
        next(error);
    }
};
}