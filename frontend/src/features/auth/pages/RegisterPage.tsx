import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authService } from "../authService.js";

import Input from "../../../components/ui/Input.js";
import Button from "../../../components/ui/Button.js";

const RegisterPage = () => {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        phone: "",
    });

    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setSubmitting(true);

        try {
            await authService.register(form);
            navigate("/login");
        } catch (err) {
            setError(
                err instanceof Error ? err.message : "Registration failed"
            );
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="bg-white rounded-xl shadow p-8">
            <h1 className="text-2xl font-bold">Create account</h1>

            {error && <p className="text-red-600 mt-3">{error}</p>}

            <form onSubmit={handleSubmit} className="space-y-4 mt-6">
                <Input label="Full name" name="name" value={form.name} onChange={handleChange} required />

                <Input label="Email" name="email" type="email" value={form.email} onChange={handleChange} required />

                <Input label="Phone" name="phone" value={form.phone} onChange={handleChange} />

                <Input label="Password" name="password" type="password" value={form.password} onChange={handleChange} required minLength={8} />

                <Button type="submit" className="w-full" disabled={submitting}>
                    {submitting ? "Creating account..." : "Register"}
                </Button>
            </form>

            <p className="mt-5 text-sm text-center">
                Already registered? <Link to="/login" className="text-indigo-600">Login</Link>
            </p>
        </div>
    );
};

export default RegisterPage;