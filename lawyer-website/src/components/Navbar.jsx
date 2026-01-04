import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

export default function Navbar() {
    const { isAuthenticated, user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="navbar">
            <div className="container">
                <div className="navbar-content">
                    <Link to="/" className="navbar-logo">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                            <path d="M12 2L3 7v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-9-5z"
                                stroke="var(--gold)" strokeWidth="2" fill="var(--gold)" fillOpacity="0.2" />
                        </svg>
                        <span>دفتر وکالت حقوقی</span>
                    </Link>

                    <div className="navbar-links">
                        <Link to="/">خانه</Link>
                        <Link to="/services">خدمات</Link>
                        <Link to="/about">درباره ما</Link>
                        <Link to="/contact">تماس با ما</Link>

                        {isAuthenticated ? (
                            <>
                                <Link to="/dashboard">داشبورد</Link>
                                <button onClick={handleLogout} className="btn btn-secondary">
                                    خروج
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/login" className="btn btn-secondary">
                                    ورود
                                </Link>
                                <Link to="/register" className="btn btn-primary">
                                    ثبت‌نام
                                </Link>
                            </>
                        )}
                    </div>

                    <button className="navbar-toggle" aria-label="Menu">
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </div>
            </div>
        </nav>
    );
}
