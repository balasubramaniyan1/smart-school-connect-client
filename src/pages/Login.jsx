
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    // Update the form whenever the user types.
    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    // Submit the login details to the backend.
    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");

        if (!formData.email.trim() || !formData.password) {
            setError("Please enter your email and password.");
            return;
        }

        try {
            setLoading(true);

            await login({
                email: formData.email.trim(),
                password: formData.password,
            });

            navigate("/dashboard", { replace: true });
        } catch (err) {
            setError(
                err.response?.data?.message || "Login failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-slate-50 px-4 py-10">

            {/* Top-right decorative design */}
            <div className="pointer-events-none absolute -right-32 -top-32 -z-10 h-96 w-96 rounded-full bg-linear-to-br from-indigo-300 via-purple-200 to-blue-100 opacity-70 blur-2xl"></div>

            <div className="pointer-events-none absolute right-12 top-10 -z-10 h-40 w-40 rounded-full border-18 border-indigo-200/50"></div>

            <div className="pointer-events-none absolute right-36 top-28 -z-10 h-12 w-12 rounded-full bg-purple-300/60"></div>

            {/* Bottom-left decorative design */}
            <div className="pointer-events-none absolute -bottom-32 -left-32 -z-10 h-96 w-96 rounded-full bg-linear-to-tr from-purple-300 via-indigo-200 to-blue-100 opacity-70 blur-2xl"></div>

            <div className="pointer-events-none absolute bottom-12 left-12 -z-10 h-36 w-36 rounded-full border-18 border-purple-200/50"></div>

            <div className="pointer-events-none absolute bottom-36 left-36 -z-10 h-12 w-12 rounded-full bg-indigo-300/60"></div>

            {/* Back to Home button */}
            <Link
                to="/"
                className="absolute left-6 top-6 z-20 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur transition hover:bg-white hover:text-indigo-600"
            >
                <span>←</span>
                Back to Home
            </Link>

            {/* Login form */}
            <div className="relative z-10 w-full max-w-md rounded-2xl border border-white bg-white/95 p-8 shadow-2xl shadow-indigo-100/70 backdrop-blur-sm sm:p-10">

                <h1 className="text-center text-3xl font-bold text-indigo-600">
                    Smart School Connect
                </h1>

                <p className="mt-2 text-center text-slate-500">
                    Welcome back! Please log in.
                </p>

                {error && (
                    <p className="mt-5 rounded-lg bg-red-100 p-3 text-sm text-red-600">
                        {error}
                    </p>
                )}

                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                    <div>
                        <label className="mb-2 block font-medium text-slate-700">
                            Email Address
                        </label>

                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                            required
                            className="w-full rounded-lg border border-slate-300 p-3 outline-hidden transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block font-medium text-slate-700">
                            Password
                        </label>

                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="Enter your password"
                            required
                            className="w-full rounded-lg border border-slate-300 p-3 outline-hidden transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-lg bg-indigo-600 p-3 font-semibold text-white transition hover:bg-indigo-700 disabled:opacity-60"
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>
                </form>

                <p className="mt-6 text-center text-sm text-slate-600">
                    Don't have an account?{" "}
                    <Link
                        to="/signup"
                        className="font-semibold text-indigo-600 hover:underline"
                    >
                        Sign up
                    </Link>
                </p>
            </div>
        </div>
    );
}

export default Login;
