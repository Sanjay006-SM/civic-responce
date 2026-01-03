import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import './Landing.css';

const Landing = () => {
    const { currentUser } = useAuth();

    useEffect(() => {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-reveal');
                }
            });
        }, observerOptions);

        const animatedElements = document.querySelectorAll('.animate-on-scroll');
        animatedElements.forEach(el => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    return (
        <div className="landing-wrapper">
            <Navbar isLanding={true} />

            {/* HER0 SECTION */}
            <section className="hero-section">
                <div className="container hero-container">
                    <div className="hero-content animate-fade-in-left">
                        <h1>Empowering Citizens to Improve Their City</h1>
                        <p className="hero-subtitle">
                            Report local civic issues like potholes, garbage, water leaks, and electricity problems —
                            directly from your phone or laptop.
                        </p>
                        <div className="hero-btns">
                            <Link to="/submit-complaint" className="btn-primary btn-lg">
                                Report an Issue
                            </Link>
                            <a href="#how-it-works" className="btn-secondary btn-lg">
                                View How It Works
                            </a>
                        </div>
                        <p className="hero-note">
                            No login required to explore. Login only when submitting a complaint.
                        </p>
                        <div className="trust-line">
                            <span>Used by citizens</span>
                            <span>Real-time updates</span>
                            <span>Transparent tracking</span>
                        </div>
                    </div>
                    <div className="hero-image animate-fade-in-right">
                        <img
                            src="/african-american-girl-s-fingers-pointing-cool-d-linear-cartoon-character-african-american-girl-s-fingers-pointing-cool-d-linear-299681783-removebg-preview.png"
                            alt="City Improvement Illustration"
                        />
                    </div>
                </div>
            </section>

            {/* PROBLEM SECTION */}
            <section className="problem-section animate-on-scroll">
                <div className="container">
                    <div className="section-header">
                        <h2>Why Smart Civic Reporter?</h2>
                        <div className="divider"></div>
                    </div>
                    <p className="section-text">
                        Many civic problems go unnoticed or unresolved due to poor communication.
                        Smart Civic Reporter bridges the gap between citizens and authorities using technology.
                    </p>
                </div>
            </section>

            {/* FEATURES SECTION */}
            <section id="features" className="features-section animate-on-scroll">
                <div className="container">
                    <div className="section-header">
                        <h2>Powerful Features</h2>
                        <div className="divider"></div>
                    </div>
                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="feature-icon"></div>
                            <h3>Easy Issue Reporting</h3>
                            <p>Submit complaints about roads, garbage, water, or electricity in seconds.</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon"></div>
                            <h3>Real-Time Updates</h3>
                            <p>Track your complaint status from Pending to Resolved with no confusion.</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon"></div>
                            <h3>Secure & Verified</h3>
                            <p>Protected by Firebase and Google Auth. Only verified admins manage reports.</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon"></div>
                            <h3>Image Evidence</h3>
                            <p>Upload photos to help authorities understand and fix problems faster.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* HOW IT WORKS */}
            <section id="how-it-works" className="how-it-works animate-on-scroll">
                <div className="container">
                    <div className="section-header">
                        <h2>How It Works</h2>
                        <div className="divider"></div>
                    </div>
                    <div className="steps-container">
                        <div className="step">
                            <div className="step-number">1</div>
                            <h3>Report</h3>
                            <p>Describe the issue and upload an image</p>
                        </div>
                        <div className="step-connector"></div>
                        <div className="step">
                            <div className="step-number">2</div>
                            <h3>Track</h3>
                            <p>View real-time status updates</p>
                        </div>
                        <div className="step-connector"></div>
                        <div className="step">
                            <div className="step-number">3</div>
                            <h3>Resolve</h3>
                            <p>Authorities review and resolve complaints</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ADMIN TRANSPARENCY */}
            <section className="transparency-section animate-on-scroll">
                <div className="container">
                    <div className="transparency-card">
                        <h2>Built for Transparency</h2>
                        <div className="transparency-content">
                            <div className="transparency-side">
                                <h3>For Authorities</h3>
                                <ul>
                                    <li>View all complaints in one place</li>
                                    <li>Update status in real time</li>
                                    <li>Prioritize urgent civic issues</li>
                                </ul>
                            </div>
                            <div className="transparency-divider"></div>
                            <div className="transparency-side">
                                <h3>For Citizens</h3>
                                <ul>
                                    <li>Track complaints step-by-step</li>
                                    <li>See real community progress</li>
                                    <li>Trust a transparent system</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FINAL CTA */}
            <section className="final-cta animate-on-scroll">
                <div className="container">
                    <h2>Be a Responsible Citizen. Start Today.</h2>
                    <div className="cta-btns">
                        <Link to="/submit-complaint" className="btn-primary btn-lg">
                            Submit a Complaint
                        </Link>
                        {!currentUser && (
                            <Link to="/login" className="btn-secondary btn-lg">
                                Login / Sign Up
                            </Link>
                        )}
                    </div>
                </div>
            </section>

            {/* FOOTER */}
            <footer className="landing-footer">
                <div className="container">
                    <div className="footer-content">
                        <div className="footer-brand">
                            <h3>Smart Civic Reporter</h3>
                            <p>A student-built civic tech solution using modern web technologies.</p>
                        </div>
                        <div className="footer-info">
                            <p>Made with React, Firebase & Cloudinary</p>
                            <p className="copyright">© 2026 Smart Civic Reporter | All Rights Reserved</p>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Landing;
