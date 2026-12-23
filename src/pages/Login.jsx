import { useState } from "react";
import { Link, Navigate, useNavigate, useLocation } from "react-router-dom";
import { useAuth, getFriendlyError } from "../context/AuthContext";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);

    const { user, loading, login, loginWithGoogle } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || "/dashboard";

    if (loading) return null;
    if (user) return <Navigate to="/dashboard" replace />;

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");
        setBusy(true);
        try {
            await login(email, password);
            navigate(from, { replace: true });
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
            navigate(from, { replace: true });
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
                <h2>Welcome back</h2>
                <p className="muted">Log in to continue to AuraFit</p>

                <form onSubmit={handleSubmit} className="auth-form">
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
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <div className="right-link">
                        <Link to="/forgot-password">Forgot password?</Link>
                    </div>

                    <button type="submit" className="btn-primary full" disabled={busy}>
                        {busy ? "Logging in..." : "Log in"}
                    </button>
                </form>

                {error && <p className="error-msg">{error}</p>}

                <div className="divider">or</div>

                <button onClick={handleGoogle} className="btn-google" disabled={busy}>
                    Continue with Google
                </button>

                <p className="switch-text">
                    New here? <Link to="/signup">Sign up</Link>
                </p>
            </div>
        </div>
    );
}
