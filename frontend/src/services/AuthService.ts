import { ApiClient } from "./ApiClient";

import type {
    ApiResponse,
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
        const response = await this.apiClient.post<
            ApiResponse<AuthResponse>,
            SignUpData
        >("/auth/signup", data);

        return response.data;
    }

    async signin(data: SignInData): Promise<AuthResponse> {
        const response = await this.apiClient.post<
            ApiResponse<AuthResponse>,
            SignInData
        >("/auth/signin", data);

        return response.data;
    }

    async getCurrentUser(token: string): Promise<User> {
        const response = await this.apiClient.get<
            ApiResponse<User>
        >("/auth/me", token);

        return response.data;
    }
}