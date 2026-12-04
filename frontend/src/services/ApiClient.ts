export class ApiClient {
    private readonly baseUrl: string;

    constructor(baseUrl: string) {
        if (!baseUrl) {
            throw new Error("API base URL is required");
        }

        this.baseUrl = baseUrl.replace(/\/$/, "");
    }

    async post<TResponse, TBody>(
        endpoint: string,
        body: TBody
    ): Promise<TResponse> {
        const response = await fetch(
            `${this.baseUrl}${endpoint}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(body)
            }
        );

        return this.handleResponse<TResponse>(response);
    }

    async get<TResponse>(
        endpoint: string,
        token: string
    ): Promise<TResponse> {
        const response = await fetch(
            `${this.baseUrl}${endpoint}`,
            {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        return this.handleResponse<TResponse>(response);
    }

    private async handleResponse<T>(
        response: Response
    ): Promise<T> {
        const data = await response.json().catch(() => null);

        if (!response.ok) {
            const message =
                data?.message ||
                "Something went wrong. Please try again.";

            throw new Error(message);
        }

        return data as T;
    }
}