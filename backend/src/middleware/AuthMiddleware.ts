import { Request, Response, NextFunction } from "express";
import { ITokenService } from "../services/ITokenService";

export class AuthMiddleware {

    constructor(
        private readonly tokenService: ITokenService
    ) {}

    authenticate = (
        req: Request,
        res: Response,
        next: NextFunction
    ): void => {

        const authorization = req.headers.authorization;

        if (!authorization) {
            res.status(401).json({
                message: "Authentication required"
            });
            return;
        }

        const [scheme, token, ...extra] = authorization.split(" ");

        if (
            scheme !== "Bearer" ||
            !token ||
            extra.length > 0
        ) {
            res.status(401).json({
                message: "Invalid authorization header"
            });
            return;
        }

        const userId = this.tokenService.verify(token);

        if (!userId) {
            res.status(401).json({
                message: "Invalid or expired token"
            });
            return;
        }

        req.user = { userId };

        next();
    };
}