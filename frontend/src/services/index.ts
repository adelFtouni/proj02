import { ApiClient } from "./ApiClient";
import { AuthService } from "./AuthService";



const apiClient = new ApiClient(
    import.meta.env.VITE_API_URL
);

export const authService = new AuthService(apiClient);