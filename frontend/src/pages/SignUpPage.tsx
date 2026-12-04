import { type FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { authService } from "../services";
import type { SignUpData } from "../types/auth.types";

function SignUpPage() {
    const navigate = useNavigate();

    const [form, setForm] = useState<SignUpData>({
        fullName: "",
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

        const fullName = form.fullName.trim();
        const email = form.email.trim().toLowerCase();

        if (fullName.length < 2 || fullName.length > 100) {
            setError("Name must be between 2 and 100 characters.");
            return;
        }

        if (new TextEncoder().encode(form.password).length > 72) {
            setError("Password must not exceed 72 bytes.");
            return;
        }

        setLoading(true);

        try {
            const response = await authService.signup({
                fullName,
                email,
                password: form.password
            });

            localStorage.setItem("auth_token", response.token);

            navigate("/dashboard", { replace: true });
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "Registration failed."
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <main>
            <h1>Create Account</h1>
            <p>Register for a new account.</p>

            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="fullName">Full name</label>
                    <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        value={form.fullName}
                        onChange={handleChange}
                        minLength={2}
                        maxLength={100}
                        autoComplete="name"
                        required
                    />
                </div>

                <div>
                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        maxLength={255}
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
                        minLength={8}
                        autoComplete="new-password"
                        required
                    />
                </div>

                {error && <p role="alert">{error}</p>}

                <button type="submit" disabled={loading}>
                    {loading ? "Creating account..." : "Sign Up"}
                </button>
            </form>

            <p>
                Already have an account?{" "}
                <Link to="/signin">Sign in</Link>
            </p>
        </main>
    );
}

export default SignUpPage;