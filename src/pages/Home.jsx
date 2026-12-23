import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Home() {
    const { user } = useAuth();
    const { hash } = useLocation();

    const [contactName, setContactName] = useState("");
    const [contactEmail, setContactEmail] = useState("");
    const [message, setMessage] = useState("");
    const [sent, setSent] = useState(false);

    useEffect(() => {
        if (hash) {
            const target = document.querySelector(hash);
            if (target) {
                target.scrollIntoView({ behavior: "smooth" });
            }
        }
    }, [hash]);

    useEffect(() => {
        if (user) {
            setContactName(user.displayName || "");
            setContactEmail(user.email || "");
        }
    }, [user]);

    function handleContactSubmit(e) {
        e.preventDefault();
        setSent(true);
        if (!user) {
            setContactName("");
            setContactEmail("");
        }
        setMessage("");
        setTimeout(() => setSent(false), 4000);
    }

    return (
        <div className="landing-page">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="hero-content">
                    <div className="badge-pill">
                        <span className="pulse-dot"></span> Mindful Movement &amp; Strength Studio
                    </div>
                    <h1>
                        Elevate your body, <span className="highlight-text">calm your mind</span> every single day.
                    </h1>
                    <p className="hero-sub">
                        Experience personalized yoga flows, functional strength coaching, and guided breathwork built for busy professionals. Track your sessions seamlessly in your member portal.
                    </p>
                    <div className="hero-btns">
                        <Link to={user ? "/dashboard" : "/signup"} className="btn-primary btn-lg">
                            {user ? "Open Member Dashboard →" : "Start Your Free Trial →"}
                        </Link>
                        <a href="#features" className="btn-outline btn-lg">
                            Explore Programs
                        </a>
                    </div>

                    <div className="trust-bar">
                        <div className="avatar-stack">
                            <span>P</span>
                            <span>R</span>
                            <span>A</span>
                            <span>K</span>
                        </div>
                        <p>Trusted by <strong>2,400+ active members</strong> across India</p>
                    </div>
                </div>

                <div className="hero-visual">
                    <div className="showcase-card main-card">
                        <div className="card-top">
                            <span className="tag-green">Live Session • 7:30 AM</span>
                            <span className="rating-chip">★ 4.95</span>
                        </div>
                        <h3>Morning Vinyasa &amp; Mobility</h3>
                        <p>Full-body joint release and core activation with Coach Meera.</p>
                        <div className="progress-wrap">
                            <div className="progress-info">
                                <span>Weekly Goal</span>
                                <span>4 / 5 Sessions</span>
                            </div>
                            <div className="progress-bar">
                                <div className="progress-fill" style={{ width: "80%" }}></div>
                            </div>
                        </div>
                    </div>

                    <div className="floating-stats">
                        <div className="mini-stat">
                            <h4>120+</h4>
                            <span>Weekly Classes</span>
                        </div>
                        <div className="mini-stat dark">
                            <h4>24/7</h4>
                            <span>On-Demand Access</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="section">
                <div className="section-head">
                    <span className="section-kicker">OUR PROGRAMS</span>
                    <h2>Designed for Sustainable Progress</h2>
                    <p>Structured routines that adapt to your schedule, energy levels, and fitness goals.</p>
                </div>

                <div className="grid-3">
                    <div className="feature-card">
                        <div className="feature-icon">🌿</div>
                        <span className="duration-tag">30 Mins • All Levels</span>
                        <h3>Morning Mobility Flow</h3>
                        <p>Gentle dynamic stretching designed to unlock stiffness and sharpen mental focus before work.</p>
                        <Link to={user ? "/dashboard" : "/signup"} className="card-link">
                            Book session →
                        </Link>
                    </div>

                    <div className="feature-card featured">
                        <div className="popular-ribbon">Most Popular</div>
                        <div className="feature-icon">⚡</div>
                        <span className="duration-tag">45 Mins • Intermediate</span>
                        <h3>Functional Strength</h3>
                        <p>Low-impact, high-efficiency strength circuits led by certified coaches to build lasting stamina.</p>
                        <Link to={user ? "/dashboard" : "/signup"} className="card-link">
                            Book session →
                        </Link>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">🌙</div>
                        <span className="duration-tag">20 Mins • Recovery</span>
                        <h3>Evening Breathwork</h3>
                        <p>Science-backed breathing techniques and guided relaxation to lower stress and improve sleep.</p>
                        <Link to={user ? "/dashboard" : "/signup"} className="card-link">
                            Book session →
                        </Link>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section id="about" className="about-banner">
                <div className="about-inner">
                    <div className="about-text">
                        <span className="section-kicker light">OUR PHILOSOPHY</span>
                        <h2>Built for real life, not perfection.</h2>
                        <p>
                            We founded AuraFit Studio to replace intimidating gym culture with a calm, welcoming digital sanctuary. Whether you have 15 minutes between meetings or a full hour on weekends, your dashboard keeps every session one click away.
                        </p>
                    </div>
                    <div className="about-metrics">
                        <div className="metric-box">
                            <h3>94%</h3>
                            <p>Members stay consistent past 6 months</p>
                        </div>
                        <div className="metric-box">
                            <h3>15+</h3>
                            <p>Certified wellness &amp; yoga specialists</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section id="testimonials" className="section">
                <div className="section-head">
                    <span className="section-kicker">MEMBER STORIES</span>
                    <h2>Loved by Our Community</h2>
                </div>
                <div className="grid-2">
                    <div className="quote-card">
                        <div className="stars">★★★★★</div>
                        <p>"AuraFit completely transformed my mornings. Signing in takes seconds, and my dashboard keeps my weekly classes super organized."</p>
                        <div className="author-row">
                            <div className="author-avatar">P</div>
                            <div>
                                <h4>Priya Sharma</h4>
                                <span>Product Designer • Member since 2025</span>
                            </div>
                        </div>
                    </div>

                    <div className="quote-card">
                        <div className="stars">★★★★★</div>
                        <p>"Clean interface, zero pressure, and incredible coaches. It is the first fitness platform I have genuinely stuck with every week."</p>
                        <div className="author-row">
                            <div className="author-avatar">R</div>
                            <div>
                                <h4>Rohan Verma</h4>
                                <span>Software Engineer • Member since 2025</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="section contact-section">
                <div className="contact-card">
                    <div className="contact-info">
                        <span className="section-kicker">GET IN TOUCH</span>
                        <h2>Have a Question?</h2>
                        <p>Need help choosing the right program or setting up your membership? Drop us a message and our team will reply within 24 hours.</p>
                        <div className="contact-details">
                            <div>📍 Studio HQ: Jaipur &amp; Online Live</div>
                            <div>✉️ hello@aurafitstudio.in</div>
                        </div>
                    </div>

                    <form onSubmit={handleContactSubmit} className="contact-form" autoComplete="off">
                        <div className="form-group">
                            <label>Full Name</label>
                            <input
                                type="text"
                                placeholder="Enter your name"
                                value={contactName}
                                onChange={(e) => setContactName(e.target.value)}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Email Address</label>
                            <input
                                type="email"
                                placeholder="you@example.com"
                                value={contactEmail}
                                onChange={(e) => setContactEmail(e.target.value)}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Message</label>
                            <textarea
                                rows="3"
                                placeholder="Tell us about your wellness goals..."
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                required
                            ></textarea>
                        </div>
                        <button type="submit" className="btn-primary full">Send Message</button>
                        {sent && <p className="success-msg">✓ Message sent! We will get back to you soon.</p>}
                    </form>
                </div>
            </section>

            <footer className="footer">
                <div className="footer-inner">
                    <span className="brand-footer">AuraFit Studio</span>
                    <p>© 2026 AuraFit Studio. Crafted for mindful movement.</p>
                </div>
            </footer>
        </div>
    );
}
