import jwt from "jsonwebtoken";
import { ITokenService } from "./ITokenService";

export class TokenService implements ITokenService {

    private readonly secret: string;

    constructor() {
        const secret = process.env.JWT_SECRET;

        if (!secret || secret.length < 32) {
            throw new Error(
                "JWT_SECRET must contain at least 32 characters"
            );
        }

        this.secret = secret;
    }

    generate(userId: string): string {
        return jwt.sign(
            { sub: userId },
            this.secret,
            { expiresIn: "1h" }
        );
    }

    verify(token: string): string | null {
        try {
            const decoded = jwt.verify(token, this.secret);

            if (
                typeof decoded === "string" ||
                typeof decoded.sub !== "string"
            ) {
                return null;
            }

            return decoded.sub;

        } catch {
            return null;
        }
    }
}