import { useState } from 'react';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState('info'); // 'info' or 'history'

    // Mock reservation history
    const reservations = [
        { id: 101, room: 'سالن کنفرانس A', date: '1402/10/12', time: '10:00 - 12:00', status: 'completed', statusLabel: 'انجام شده' },
        { id: 102, room: 'اتاق جلسات B', date: '1402/10/15', time: '14:00 - 15:00', status: 'upcoming', statusLabel: 'پیش‌رو' },
        { id: 103, room: 'فضای خلاق', date: '1402/10/08', time: '09:00 - 17:00', status: 'cancelled', statusLabel: 'لغو شده' },
    ];

    return (
        <>
            <Navbar />
            <div className="page-header">
                <h1 className="page-title">پروفایل کاربری</h1>
                <p className="page-subtitle">مدیریت حساب و مشاهده تاریخچه فعالیت‌ها</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
                {/* Profile Sidebar */}
                <div className="card" style={{ height: 'fit-content', textAlign: 'center' }}>
                    <div style={{
                        width: '100px',
                        height: '100px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                        margin: '0 auto 1rem',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '3rem',
                        color: 'white',
                        fontWeight: 'bold'
                    }}>
                        {user?.name?.charAt(0) || 'U'}
                    </div>
                    <h2 style={{ marginBottom: '0.5rem' }}>{user?.name || 'کاربر مهمان'}</h2>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>{user?.email}</p>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <button
                            className={`btn ${activeTab === 'info' ? '' : 'btn-secondary'}`}
                            onClick={() => setActiveTab('info')}
                            style={{ width: '100%' }}
                        >
                            اطلاعات حساب
                        </button>
                        <button
                            className={`btn ${activeTab === 'history' ? '' : 'btn-secondary'}`}
                            onClick={() => setActiveTab('history')}
                            style={{ width: '100%' }}
                        >
                            تاریخچه رزروها
                        </button>
                    </div>
                </div>

                {/* Content Area */}
                <div className="card">
                    {activeTab === 'info' && (
                        <div>
                            <h3 className="card-title">ویرایش اطلاعات</h3>
                            <form className="form" onSubmit={(e) => e.preventDefault()}>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                    <div className="form-group">
                                        <label className="label">نام و نام خانوادگی</label>
                                        <input type="text" className="input" defaultValue={user?.name} />
                                    </div>
                                    <div className="form-group">
                                        <label className="label">شماره موبایل</label>
                                        <input type="tel" className="input" placeholder="0912..." />
                                    </div>
                                    <div className="form-group">
                                        <label className="label">ایمیل</label>
                                        <input type="email" className="input" defaultValue={user?.email} disabled style={{ opacity: 0.7 }} />
                                    </div>
                                    <div className="form-group">
                                        <label className="label">سمت شغلی</label>
                                        <input type="text" className="input" placeholder="مثلاً: طراح رابط کاربری" />
                                    </div>
                                </div>
                                <div style={{ marginTop: '2rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
                                    <h4 style={{ marginBottom: '1rem' }}>تغییر رمز عبور</h4>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                        <div className="form-group">
                                            <label className="label">رمز عبور فعلی</label>
                                            <input type="password" className="input" />
                                        </div>
                                        <div className="form-group">
                                            <label className="label">رمز عبور جدید</label>
                                            <input type="password" className="input" />
                                        </div>
                                    </div>
                                </div>
                                <button className="btn" style={{ marginTop: '1.5rem' }}>ذخیره تغییرات ✓</button>
                            </form>
                        </div>
                    )}

                    {activeTab === 'history' && (
                        <div>
                            <h3 className="card-title">رزروهای اخیر</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {reservations.map(res => (
                                    <div key={res.id} style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        padding: '1rem',
                                        background: 'rgba(255,255,255,0.03)',
                                        borderRadius: 'var(--radius-md)',
                                        border: '1px solid var(--border-dim)'
                                    }}>
                                        <div>
                                            <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{res.room}</div>
                                            <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.25rem' }}>
                                                📅 {res.date} • ⏰ {res.time}
                                            </div>
                                        </div>
                                        <div style={{
                                            padding: '0.5rem 1rem',
                                            borderRadius: '20px',
                                            fontSize: '0.85rem',
                                            backgroundColor:
                                                res.status === 'completed' ? 'rgba(16, 185, 129, 0.2)' :
                                                    res.status === 'upcoming' ? 'rgba(59, 130, 246, 0.2)' :
                                                        'rgba(239, 68, 68, 0.2)',
                                            color:
                                                res.status === 'completed' ? 'var(--success)' :
                                                    res.status === 'upcoming' ? '#60a5fa' :
                                                        'var(--error)'
                                        }}>
                                            {res.statusLabel}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
