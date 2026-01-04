import Navbar from '../../components/Navbar';
import Chart from '../../components/Chart';

export default function Reports() {
    const monthlyData = [
        { label: 'فروردین', value: 45 },
        { label: 'اردیبهشت', value: 52 },
        { label: 'خرداد', value: 48 },
        { label: 'تیر', value: 65 },
        { label: 'مرداد', value: 58 },
        { label: 'شهریور', value: 72 }
    ];

    const roomUsageData = [
        { label: 'سالن کنفرانس A', value: 89 },
        { label: 'اتاق جلسات B', value: 76 },
        { label: 'فضای خلاق', value: 65 },
        { label: 'اتاق مدیریت', value: 54 },
        { label: 'سالن آموزش', value: 82 }
    ];

    return (
        <>
            <Navbar />

            <div className="page-header">
                <h1 className="page-title">گزارش‌گیری و آمار</h1>
                <p className="page-subtitle">تحلیل عملکرد و آمار استفاده از سیستم</p>
            </div>

            <div style={{ display: 'flex', gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-lg)' }}>
                <select className="select" style={{ maxWidth: '200px' }}>
                    <option>۶ ماه اخیر</option>
                    <option>۳ ماه اخیر</option>
                    <option>۱ ماه اخیر</option>
                </select>
                <button className="btn btn-secondary">
                    ◪ خروجی PDF
                </button>
                <button className="btn btn-secondary">
                    ◫ خروجی Excel
                </button>
            </div>

            <div style={{ display: 'grid', gap: 'var(--spacing-lg)', marginBottom: 'var(--spacing-xl)' }}>
                <Chart
                    data={monthlyData}
                    type="bar"
                    title="تعداد رزروها (ماهانه)"
                />
                <Chart
                    data={roomUsageData}
                    type="bar"
                    title="میزان استفاده از اتاق‌ها (%)"
                />
            </div>

            <div className="card">
                <h3 style={{ marginBottom: 'var(--spacing-md)', fontSize: '1.25rem' }}>
                    خلاصه آماری
                </h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--spacing-md)' }}>
                    <div style={{ padding: 'var(--spacing-md)', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
                        <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>میانگین رزرو روزانه</div>
                        <div style={{ fontSize: '1.5rem', fontWeight: '600', color: 'var(--accent-gold)' }}>۱۸.۵</div>
                    </div>
                    <div style={{ padding: 'var(--spacing-md)', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
                        <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>نرخ استفاده</div>
                        <div style={{ fontSize: '1.5rem', fontWeight: '600', color: 'var(--accent-gold)' }}>٪۷۶</div>
                    </div>
                    <div style={{ padding: 'var(--spacing-md)', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
                        <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>پیک ساعت</div>
                        <div style={{ fontSize: '1.5rem', fontWeight: '600', color: 'var(--accent-gold)' }}>۱۴:۰۰</div>
                    </div>
                    <div style={{ padding: 'var(--spacing-md)', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
                        <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>محبوب‌ترین روز</div>
                        <div style={{ fontSize: '1.5rem', fontWeight: '600', color: 'var(--accent-gold)' }}>چهارشنبه</div>
                    </div>
                </div>
            </div>
        </>
    );
}
