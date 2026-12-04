import {
    Request,
    Response,
    NextFunction,
    ErrorRequestHandler
} from "express";

import { AuthError } from "../services/AuthError";

export const errorMiddleware: ErrorRequestHandler = (
    error: unknown,
    req: Request,
    res: Response,
    next: NextFunction
): void => {

    if (error instanceof AuthError) {
        res.status(error.statusCode).json({
            message: error.message
        });
        return;
    }

    console.error("Unexpected error:", error);

    res.status(500).json({
        message: "Internal server error"
    });
};