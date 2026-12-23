import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const name = user?.displayName || user?.email?.split("@")[0] || "Member";
    const initial = name.charAt(0).toUpperCase();

    async function handleLogout() {
        await logout();
        navigate("/");
    }

    return (
        <div className="auth-page">
            <div className="dashboard-card">
                <h2>Welcome, {name}!</h2>
                <p className="muted">You are logged in to your member portal</p>

                <div className="profile-banner">
                    {user?.photoURL ? (
                        <img src={user.photoURL} alt={name} className="avatar-lg" />
                    ) : (
                        <div className="avatar-lg">{initial}</div>
                    )}
                    <div>
                        <h4>{name}</h4>
                        <p className="muted" style={{ marginBottom: "6px" }}>{user?.email}</p>
                        <span className="status-badge">✓ Verified Member</span>
                    </div>
                </div>

                <div className="bookings-box">
                    <h3>My Upcoming Classes</h3>
                    <div className="booking-item">
                        <span>Morning Mobility Flow</span>
                        <span className="time-tag">Tomorrow, 7:30 AM</span>
                    </div>
                    <div className="booking-item">
                        <span>Core &amp; Functional Strength</span>
                        <span className="time-tag">Friday, 6:00 PM</span>
                    </div>
                </div>

                <button onClick={handleLogout} className="btn-outline full">
                    Logout
                </button>
            </div>
        </div>
    );
}