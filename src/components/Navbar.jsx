import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';

export default function Navbar() {
    const { user, logout } = useAuth();
    const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotification();
    const [showNotifs, setShowNotifs] = useState(false);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <div className="navbar">
            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                <div>
                    <h2 className="navbar-title">خوش آمدید</h2>
                </div>
            </div>

            <div className="navbar-user">
                {/* Notification Bell */}
                <div style={{ position: 'relative' }}>
                    <button
                        onClick={() => setShowNotifs(!showNotifs)}
                        style={{
                            background: 'transparent',
                            border: 'none',
                            cursor: 'pointer',
                            fontSize: '1.5rem',
                            color: 'var(--text-primary)',
                            padding: '0.5rem',
                            position: 'relative'
                        }}
                    >
                        🔔
                        {unreadCount > 0 && (
                            <span style={{
                                position: 'absolute',
                                top: '0',
                                right: '0',
                                background: 'var(--error)',
                                color: 'white',
                                fontSize: '0.7rem',
                                width: '18px',
                                height: '18px',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                border: '2px solid var(--card-bg)'
                            }}>
                                {unreadCount}
                            </span>
                        )}
                    </button>

                    {showNotifs && (
                        <div style={{
                            position: 'absolute',
                            top: '120%',
                            left: '0',
                            width: '320px',
                            background: 'var(--card-bg)',
                            border: '1px solid var(--border-color)',
                            borderRadius: 'var(--radius-lg)',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
                            zIndex: 1000,
                            backdropFilter: 'blur(10px)'
                        }}>
                            <div style={{
                                padding: '1rem',
                                borderBottom: '1px solid var(--border-color)',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center'
                            }}>
                                <span style={{ fontWeight: 'bold' }}>اعلانات</span>
                                <button
                                    onClick={markAllAsRead}
                                    style={{ fontSize: '0.8rem', color: 'var(--primary)', background: 'none', border: 'none', cursor: 'pointer' }}
                                >
                                    خوانده شده همه ✓
                                </button>
                            </div>
                            <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
                                {notifications.length === 0 ? (
                                    <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                                        پیامی ندارید
                                    </div>
                                ) : (
                                    notifications.map(notif => (
                                        <div
                                            key={notif.id}
                                            onClick={() => markAsRead(notif.id)}
                                            style={{
                                                padding: '1rem',
                                                borderBottom: '1px solid var(--border-color)',
                                                background: notif.read ? 'transparent' : 'rgba(var(--primary-rgb), 0.05)',
                                                cursor: 'pointer',
                                                transition: 'background 0.2s'
                                            }}
                                            onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                                            onMouseLeave={(e) => e.currentTarget.style.background = notif.read ? 'transparent' : 'rgba(var(--primary-rgb), 0.05)'}
                                        >
                                            <div style={{ fontSize: '0.9rem', marginBottom: '0.3rem' }}>{notif.message}</div>
                                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{notif.time}</div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                    )}
                </div>

                <div className="user-info">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <div className="user-name">{user?.name || 'کاربر'}</div>
                        <Link to="/profile" style={{
                            background: 'rgba(255,255,255,0.1)',
                            borderRadius: '50%',
                            width: '24px',
                            height: '24px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'inherit',
                            textDecoration: 'none',
                            fontSize: '0.8rem'
                        }} title="مشاهده پروفایل">
                            👤
                        </Link>
                    </div>
                    <div className="user-role" style={{ color: user?.role === 'admin' ? 'var(--accent-gold)' : 'var(--text-muted)' }}>
                        {user?.role === 'admin' ? 'ادمین سیستم' : 'کارمند'}
                    </div>
                </div>
                <button onClick={handleLogout} className="btn btn-secondary">
                    خروج ◄
                </button>
            </div>
        </div>
    );
}
