import { IUserRepository } from "../repositories/IUserRepository";
import { IPasswordService } from "./IPasswordService";
import { ITokenService } from "./ITokenService";
import { AuthError } from "./AuthError";

export class AuthService {

    constructor(
        private readonly userRepository: IUserRepository,
        private readonly passwordService: IPasswordService,
        private readonly tokenService: ITokenService
    ) {}

    async signup(data: {
        fullName: string;
        email: string;
        password: string;
    }) {
        const email = data.email.trim().toLowerCase();

        const existingUser =
            await this.userRepository.findByEmail(email);

        if (existingUser) {
            throw new AuthError("Email already registered", 409);
        }

        const passwordHash =
            await this.passwordService.hash(data.password);

      let user;

try {
    user = await this.userRepository.create({
        fullName: data.fullName.trim(),
        email,
        passwordHash
    });

} catch (error) {

    if (
        typeof error === "object" &&
        error !== null &&
        "code" in error &&
        error.code === "23505"
    ) {
        throw new AuthError("Email already registered", 409);
    }

    throw error;
}

        const token = this.tokenService.generate(user.id);

        return {
            user: {
                id: user.id,
                fullName: user.fullName,
                email: user.email,
                createdAt: user.createdAt
            },
            token
        };
    }

    async signin(data: {
        email: string;
        password: string;
    }) {
        const email = data.email.trim().toLowerCase();

        const user =
            await this.userRepository.findByEmail(email);

        if (!user) {
            throw new AuthError("Invalid email or password", 401);
        }

        const passwordMatches =
            await this.passwordService.compare(
                data.password,
                user.passwordHash
            );

        if (!passwordMatches) {
            throw new AuthError("Invalid email or password", 401);
        }

        const token = this.tokenService.generate(user.id);

        return {
            user: {
                id: user.id,
                fullName: user.fullName,
                email: user.email,
                createdAt: user.createdAt
            },
            token
        };
    }

    // who is currently logged in

    async getCurrentUser(userId: string) {

    const user = await this.userRepository.findById(userId);

    if (!user) {
        return null;
    }

    return {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        createdAt: user.createdAt
    };
}
}