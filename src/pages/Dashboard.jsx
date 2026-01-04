import Navbar from '../components/Navbar';
import StatCard from '../components/StatCard';

export default function Dashboard() {
    return (
        <>
            <Navbar />
            <div className="page-header">
                <h1 className="page-title">داشبورد آنالیتیک</h1>
                <p className="page-subtitle">آمار و تحلیل فضای کاری شما</p>
            </div>

            <div className="stats-grid">
                <StatCard
                    title="پرطرفدارترین اتاق"
                    value="سالن کنفرانس A"
                    icon="★"
                />
                <StatCard
                    title="شلوغ‌ترین روز"
                    value="چهارشنبه"
                    icon="◉"
                />
                <StatCard
                    title="کاربران فعال"
                    value="۱۴ نفر"
                    icon="●"
                />
                <StatCard
                    title="رزروهای امروز"
                    value="۸ رزرو"
                    icon="✓"
                />
            </div>

            <div className="card" style={{ marginTop: 'var(--spacing-xl)' }}>
                <h3 style={{ marginBottom: 'var(--spacing-md)', fontSize: '1.5rem' }}>
                    آمار هفته جاری
                </h3>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                    gap: 'var(--spacing-md)',
                    padding: 'var(--spacing-md)',
                    background: 'var(--bg-secondary)',
                    borderRadius: 'var(--radius-md)'
                }}>
                    <div style={{ textAlign: 'center' }}>
                        <div style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>شنبه</div>
                        <div style={{ fontSize: '1.5rem', fontWeight: '600' }}>۱۲</div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        <div style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>یکشنبه</div>
                        <div style={{ fontSize: '1.5rem', fontWeight: '600' }}>۱۵</div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        <div style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>دوشنبه</div>
                        <div style={{ fontSize: '1.5rem', fontWeight: '600' }}>۱۰</div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        <div style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>سه‌شنبه</div>
                        <div style={{ fontSize: '1.5rem', fontWeight: '600' }}>۱۸</div>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        <div style={{ color: 'var(--text-muted)', marginBottom: '0.5rem' }}>چهارشنبه</div>
                        <div style={{ fontSize: '1.5rem', fontWeight: '600', color: 'var(--accent-primary)' }}>۲۲</div>
                    </div>
                </div>
            </div>
        </>
    );
}
