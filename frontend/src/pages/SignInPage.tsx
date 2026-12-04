import { type FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { authService } from "../services";
import type { SignInData } from "../types/auth.types";

function SignInPage() {
    const navigate = useNavigate();

    const [form, setForm] = useState<SignInData>({
        email: "",
        password: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    function handleChange(
        event: React.ChangeEvent<HTMLInputElement>
    ) {
        const { name, value } = event.target;

        setForm((previous) => ({
            ...previous,
            [name]: value
        }));
    }

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        setError("");
        setLoading(true);

        try {
            const response = await authService.signin({
                email: form.email.trim().toLowerCase(),
                password: form.password
            });

            localStorage.setItem("auth_token", response.token);

            navigate("/dashboard", { replace: true });
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "Sign in failed."
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <main>
            <h1>Sign In</h1>
            <p>Access your account.</p>

            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        autoComplete="email"
                        required
                    />
                </div>

                <div>
                    <label htmlFor="password">Password</label>
                    <input
                        id="password"
                        name="password"
                        type="password"
                        value={form.password}
                        onChange={handleChange}
                        autoComplete="current-password"
                        required
                    />
                </div>

                {error && <p role="alert">{error}</p>}

                <button type="submit" disabled={loading}>
                    {loading ? "Signing in..." : "Sign In"}
                </button>
            </form>

            <p>
                Don't have an account?{" "}
                <Link to="/signup">Create account</Link>
            </p>
        </main>
    );
}

export default SignInPage;