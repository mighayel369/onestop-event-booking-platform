import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext.js";

import Input from "../../../components/ui/Input.js";
import Button from "../../../components/ui/Button.js";

const LoginPage = () => {
    const { login, user } = useAuth();

    const navigate = useNavigate();
    const location = useLocation();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        setError("");
        setSubmitting(true);

        try {
            const loggedInUser = await login(email, password);

            if (loggedInUser.role === "admin") {
                navigate("/admin/dashboard");
            } else {
                navigate(location.state?.from?.pathname || "/");
            }
        } catch (err: any) {
            setError(
                err.message ||
                "Login failed. Please try again."
            );
        }
        finally {
            setSubmitting(false);
        }
    };

    if (user) {
        return null;
    }

    return (
        <div className="bg-white rounded-xl shadow p-8">
            <h1 className="text-2xl font-bold">Welcome back</h1>
            <p className="text-gray-500 mt-2 mb-6">
                Login to your Onestop account.
            </p>

            {error && (
                <p className="text-red-600 mb-4">{error}</p>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                    label="Email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <Input
                    label="Password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <Button type="submit" className="w-full" disabled={submitting}>
                    {submitting ? "Logging in..." : "Login"}
                </Button>
            </form>

            <p className="mt-5 text-sm text-center">
                Don't have an account? <Link className="text-indigo-600" to="/register">Register</Link>
            </p>
        </div>
    );
};

export default LoginPage;