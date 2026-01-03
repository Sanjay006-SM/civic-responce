import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = ({ isLanding = false }) => {
    const { currentUser, logout, isAdmin } = useAuth();

    const handleLogout = async () => {
        try {
            await logout();
        } catch (error) {
            console.error('Failed to logout:', error);
        }
    };

    return (
        <nav className={`navbar ${isLanding ? 'navbar-landing' : ''}`}>
            <div className="nav-container">
                <Link to="/" className="nav-brand">
                    Smart Civic Reporter
                </Link>

                <div className="nav-links">
                    {currentUser ? (
                        <>
                            {isAdmin() ? (
                                <Link to="/admin" className="nav-link admin-link">Admin Dashboard</Link>
                            ) : (
                                <>
                                    <Link to="/dashboard" className="nav-link">Dashboard</Link>
                                    <Link to="/submit-complaint" className="nav-link">Submit Complaint</Link>
                                </>
                            )}
                        </>
                    ) : (
                        <>
                            <a href="#features" className="nav-link">Features</a>
                            <a href="#how-it-works" className="nav-link">How it Works</a>
                        </>
                    )}
                </div>

                <div className="nav-user">
                    {currentUser ? (
                        <>
                            <span className="user-email">{currentUser?.email}</span>
                            <button onClick={handleLogout} className="btn-logout">
                                Logout
                            </button>
                        </>
                    ) : (
                        <div className="auth-btns">
                            <Link to="/login" className="nav-link">Login</Link>
                            <Link to="/login" className="btn-primary" style={{ padding: '8px 20px', marginLeft: '10px' }}>Sign Up</Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
