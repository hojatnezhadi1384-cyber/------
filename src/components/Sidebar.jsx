import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Sidebar() {
    const location = useLocation();
    const { user } = useAuth();

    const navItems = [
        { path: '/dashboard', label: 'داشبورد', icon: '◈' },
        { path: '/rooms', label: 'اتاق‌ها', icon: '▦' },
        { path: '/reservations', label: 'رزروها', icon: '◉' },
        { path: '/tasks', label: 'وظایف', icon: '◆' }
    ];

    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <h1 className="sidebar-title">مدیریت فضای کار</h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                    سیستم رزرو اتاق‌ها
                </p>
            </div>

            <nav className="sidebar-nav">
                {navItems.map(item => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
                    >
                        <span className="nav-icon">{item.icon}</span>
                        <span>{item.label}</span>
                    </Link>
                ))}

                {user?.role === 'admin' && (
                    <div style={{ borderTop: '1px solid var(--border-color)', marginTop: 'var(--spacing-md)', paddingTop: 'var(--spacing-md)' }}>
                        <Link
                            to="/admin/dashboard"
                            className={`nav-link ${location.pathname.startsWith('/admin') ? 'active' : ''}`}
                            style={{ background: 'rgba(212, 175, 55, 0.1)', borderRight: '3px solid var(--accent-gold)' }}
                        >
                            <span className="nav-icon" style={{ color: 'var(--accent-gold)' }}>⚙</span>
                            <span style={{ color: 'var(--accent-gold)', fontWeight: 'bold' }}>پنل مدیریت</span>
                        </Link>
                    </div>
                )}
            </nav>
        </aside>
    );
}
