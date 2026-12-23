import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth, getFriendlyError } from "../context/AuthContext";

export default function Signup() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);

    const { user, loading, signup, loginWithGoogle } = useAuth();
    const navigate = useNavigate();

    if (loading) return null;
    if (user) return <Navigate to="/dashboard" replace />;

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");

        if (name.trim().length < 2) {
            return setError("Please enter your full name.");
        }
        if (password.length < 6) {
            return setError("Password must be at least 6 characters.");
        }

        setBusy(true);
        try {
            await signup(name.trim(), email, password);
            navigate("/dashboard");
        } catch (err) {
            setError(getFriendlyError(err.code));
        } finally {
            setBusy(false);
        }
    }

    async function handleGoogle() {
        setError("");
        setBusy(true);
        try {
            await loginWithGoogle();
            navigate("/dashboard");
        } catch (err) {
            const msg = getFriendlyError(err.code);
            if (msg) setError(msg);
        } finally {
            setBusy(false);
        }
    }

    return (
        <div className="auth-page">
            <div className="auth-card">
                <h2>Create account</h2>
                <p className="muted">It only takes a minute</p>

                <form onSubmit={handleSubmit} className="auth-form">
                    <label>Name</label>
                    <input
                        type="text"
                        placeholder="Your full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />

                    <label>Email</label>
                    <input
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <label>Password</label>
                    <input
                        type="password"
                        placeholder="At least 6 characters"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <button type="submit" className="btn-primary full" disabled={busy}>
                        {busy ? "Creating account..." : "Create account"}
                    </button>
                </form>

                {error && <p className="error-msg">{error}</p>}

                <div className="divider">or</div>

                <button onClick={handleGoogle} className="btn-google" disabled={busy}>
                    Continue with Google
                </button>

                <p className="switch-text">
                    Have an account? <Link to="/login">Log in</Link>
                </p>
            </div>
        </div>
    );
}
