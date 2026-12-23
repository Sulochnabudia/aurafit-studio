import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
    const { user, logout } = useAuth();
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();

    const name = user?.displayName || user?.email?.split("@")[0] || "Member";
    const initial = name.charAt(0).toUpperCase();

    async function handleLogout() {
        await logout();
        setOpen(false);
        navigate("/");
    }

    return (
        <header className="navbar">
            <div className="nav-inner">
                <Link to="/" className="brand" onClick={() => setOpen(false)}>
                    <svg
                        width="28"
                        height="28"
                        viewBox="0 0 32 32"
                        fill="none"
                        xmlns="http://w3.org"
                    >
                        <rect width="32" height="32" rx="8" fill="#1f5c4b" />
                        <path
                            d="M16 7C11.5 11.5 10 16.5 16 25C22 16.5 20.5 11.5 16 7Z"
                            fill="#d97742"
                        />
                        <path
                            d="M16 12C13.5 14.5 13 17.5 16 22C19 17.5 18.5 14.5 16 12Z"
                            fill="#ffffff"
                        />
                    </svg>
                    <span>AuraFit Studio</span>
                </Link>

                <button className="menu-btn" onClick={() => setOpen(!open)}>
                    {open ? "✕" : "☰"}
                </button>

                <nav className={`nav-links ${open ? "active" : ""}`}>
                    <Link to="/" onClick={() => setOpen(false)}>Home</Link>
                    <Link to="/#features" onClick={() => setOpen(false)}>Features</Link>
                    <Link to="/#about" onClick={() => setOpen(false)}>About</Link>
                    <Link to="/#testimonials" onClick={() => setOpen(false)}>Testimonials</Link>
                    <Link to="/#contact" onClick={() => setOpen(false)}>Contact</Link>

                    <div className="nav-actions">
                        {user ? (
                            <>
                                <Link to="/dashboard" className="user-pill" onClick={() => setOpen(false)}>
                                    <span className="avatar-sm">{initial}</span>
                                    <span>{name}</span>
                                </Link>
                                <button onClick={handleLogout} className="btn-outline">
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="btn-outline" onClick={() => setOpen(false)}>
                                    Log in
                                </Link>
                                <Link to="/signup" className="btn-primary" onClick={() => setOpen(false)}>
                                    Sign up
                                </Link>
                            </>
                        )}
                    </div>
                </nav>
            </div>
        </header>
    );
}