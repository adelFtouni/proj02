export interface User {
    id: string;
    fullName: string;
    email: string;
    createdAt: string;
}

export interface AuthResponse {
    user: User;
    token: string;
}

export interface SignUpData {
    fullName: string;
    email: string;
    password: string;
}

export interface SignInData {
    email: string;
    password: string;
}

export interface ApiResponse<T> {
    message: string;
    data: T;
}