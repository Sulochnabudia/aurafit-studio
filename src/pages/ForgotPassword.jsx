import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth, getFriendlyError } from "../context/AuthContext";

export default function ForgotPassword() {
    const [email, setEmail] = useState("");
    const [msg, setMsg] = useState("");
    const [error, setError] = useState("");
    const [busy, setBusy] = useState(false);
    const { resetPassword } = useAuth();

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");
        setMsg("");
        setBusy(true);
        try {
            await resetPassword(email);
            setMsg("Password reset email sent! Check your inbox.");
        } catch (err) {
            setError(getFriendlyError(err.code));
        } finally {
            setBusy(false);
        }
    }

    return (
        <div className="auth-page">
            <div className="auth-card">
                <h2>Reset password</h2>
                <p className="muted">We will send a reset link to your email</p>

                <form onSubmit={handleSubmit} className="auth-form">
                    <label>Email</label>
                    <input
                        type="email"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <button type="submit" className="btn-primary full" disabled={busy}>
                        {busy ? "Sending..." : "Send reset link"}
                    </button>
                </form>

                {msg && <p className="success-msg">{msg}</p>}
                {error && <p className="error-msg">{error}</p>}

                <p className="switch-text">
                    Remembered it? <Link to="/login">Log in</Link>
                </p>
            </div>
        </div>
    );
}
