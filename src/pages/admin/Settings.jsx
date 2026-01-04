import Navbar from '../../components/Navbar';

export default function Settings() {
    return (
        <>
            <Navbar />

            <div className="page-header">
                <h1 className="page-title">تنظیمات سیستم</h1>
                <p className="page-subtitle">مدیریت تنظیمات و پیکربندی</p>
            </div>

            <div style={{ display: 'grid', gap: 'var(--spacing-lg)' }}>
                <div className="card">
                    <h3 style={{ marginBottom: 'var(--spacing-md)', fontSize: '1.25rem' }}>
                        ⚙ تنظیمات عمومی
                    </h3>
                    <form className="form" style={{ maxWidth: '100%' }}>
                        <div className="form-group">
                            <label className="label">نام سیستم</label>
                            <input className="input" defaultValue="سیستم مدیریت فضای کاری" />
                        </div>
                        <div className="form-group">
                            <label className="label">ایمیل پشتیبانی</label>
                            <input type="email" className="input" defaultValue="support@workspace.com" />
                        </div>
                        <button type="submit" className="btn">ذخیره تغییرات ►</button>
                    </form>
                </div>

                <div className="card">
                    <h3 style={{ marginBottom: 'var(--spacing-md)', fontSize: '1.25rem' }}>
                        ◷ ساعات کاری
                    </h3>
                    <form className="form" style={{ maxWidth: '100%' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-md)' }}>
                            <div className="form-group">
                                <label className="label">ساعت شروع</label>
                                <input type="time" className="input" defaultValue="08:00" />
                            </div>
                            <div className="form-group">
                                <label className="label">ساعت پایان</label>
                                <input type="time" className="input" defaultValue="20:00" />
                            </div>
                        </div>
                        <button type="submit" className="btn">ذخیره تغییرات ►</button>
                    </form>
                </div>

                <div className="card">
                    <h3 style={{ marginBottom: 'var(--spacing-md)', fontSize: '1.25rem' }}>
                        ◉ قوانین رزرو
                    </h3>
                    <form className="form" style={{ maxWidth: '100%' }}>
                        <div className="form-group">
                            <label className="label">حداکثر مدت رزرو (ساعت)</label>
                            <input type="number" className="input" defaultValue="4" min="1" max="24" />
                        </div>
                        <div className="form-group">
                            <label className="label">حداکثر رزرو همزمان برای هر کاربر</label>
                            <input type="number" className="input" defaultValue="3" min="1" />
                        </div>
                        <div className="form-group">
                            <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)', cursor: 'pointer' }}>
                                <input type="checkbox" defaultChecked />
                                <span className="label">نیاز به تایید مدیر برای رزرو</span>
                            </label>
                        </div>
                        <button type="submit" className="btn">ذخیره تغییرات ►</button>
                    </form>
                </div>

                <div className="card">
                    <h3 style={{ marginBottom: 'var(--spacing-md)', fontSize: '1.25rem' }}>
                        ◔ تنظیمات نوتیفیکیشن
                    </h3>
                    <form className="form" style={{ maxWidth: '100%' }}>
                        <div className="form-group">
                            <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)', cursor: 'pointer' }}>
                                <input type="checkbox" defaultChecked />
                                <span className="label">ارسال ایمیل تایید رزرو</span>
                            </label>
                        </div>
                        <div className="form-group">
                            <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)', cursor: 'pointer' }}>
                                <input type="checkbox" defaultChecked />
                                <span className="label">یادآوری قبل از رزرو (۳۰ دقیقه)</span>
                            </label>
                        </div>
                        <div className="form-group">
                            <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)', cursor: 'pointer' }}>
                                <input type="checkbox" />
                                <span className="label">اطلاع‌رسانی لغو رزرو</span>
                            </label>
                        </div>
                        <button type="submit" className="btn">ذخیره تغییرات ►</button>
                    </form>
                </div>
            </div>
        </>
    );
}
