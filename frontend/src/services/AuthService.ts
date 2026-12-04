import type { ApiClient } from "./ApiClient";

import type {
    AuthResponse,
    SignInData,
    SignUpData,
    User
} from "../types/auth.types";

export class AuthService {
    
    constructor(
        private readonly apiClient: ApiClient
    ) {}

    async signup(data: SignUpData): Promise<AuthResponse> {
        return this.apiClient.post<AuthResponse, SignUpData>(
            "/auth/signup",
            data
        );
    }

    async signin(data: SignInData): Promise<AuthResponse> {
        return this.apiClient.post<AuthResponse, SignInData>(
            "/auth/signin",
            data
        );
    }

    async getCurrentUser(token: string): Promise<User> {
        return this.apiClient.get<User>(
            "/auth/me",
            token
        );
    }
}