import { Link, useLocation } from 'react-router-dom';

export default function AdminSidebar() {
    const location = useLocation();

    const navItems = [
        { path: '/admin/dashboard', label: 'داشبورد', icon: '◈' },
        { path: '/admin/users', label: 'مدیریت کاربران', icon: '●' },
        { path: '/admin/rooms', label: 'مدیریت اتاق‌ها', icon: '▦' },
        { path: '/admin/reservations', label: 'مدیریت رزروها', icon: '◉' },
        { path: '/admin/reports', label: 'گزارش‌گیری', icon: '◪' },
        { path: '/admin/calendar', label: 'تقویم', icon: '▣' },
        { path: '/admin/settings', label: 'تنظیمات', icon: '⚙' },
        { path: '/admin/notifications', label: 'نوتیفیکیشن', icon: '◔' }
    ];

    return (
        <aside className="sidebar">
            <div className="sidebar-header">
                <h1 className="sidebar-title">پنل مدیریت</h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                    سیستم مدیریت جامع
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

                <div style={{ borderTop: '1px solid var(--border-color)', marginTop: 'var(--spacing-md)', paddingTop: 'var(--spacing-md)' }}>
                    <Link to="/dashboard" className="nav-link">
                        <span className="nav-icon">◄</span>
                        <span>بازگشت به پنل کاربر</span>
                    </Link>
                </div>
            </nav>
        </aside>
    );
}
