import Navbar from '../../components/Navbar';
import StatCard from '../../components/StatCard';
import Chart from '../../components/Chart';

export default function AdminDashboard() {
    const chartData = [
        { label: 'شنبه', value: 12 },
        { label: 'یکشنبه', value: 15 },
        { label: 'دوشنبه', value: 10 },
        { label: 'سه‌شنبه', value: 18 },
        { label: 'چهارشنبه', value: 22 },
        { label: 'پنجشنبه', value: 8 },
        { label: 'جمعه', value: 5 }
    ];

    const recentActivities = [
        { user: 'علی احمدی', action: 'رزرو سالن کنفرانس A', time: '۲ دقیقه پیش' },
        { user: 'مریم کریمی', action: 'لغو رزرو اتاق جلسات', time: '۱۵ دقیقه پیش' },
        { user: 'رضا محمدی', action: 'ویرایش پروفایل', time: '۳۰ دقیقه پیش' },
        { user: 'سارا رضایی', action: 'رزرو فضای خلاق', time: '۱ ساعت پیش' }
    ];

    return (
        <>
            <Navbar />

            <div className="page-header">
                <h1 className="page-title">پنل مدیریت</h1>
                <p className="page-subtitle">آمار و گزارش‌های کلیدی سیستم</p>
            </div>

            {/* KPI Cards */}
            <div className="kpi-grid">
                <StatCard
                    title="کل کاربران"
                    value="۲۴۸"
                    icon="●"
                />
                <StatCard
                    title="کل اتاق‌ها"
                    value="۱۲"
                    icon="▦"
                />
                <StatCard
                    title="رزروهای امروز"
                    value="۱۸"
                    icon="◉"
                />
                <StatCard
                    title="درآمد ماه جاری"
                    value="۵۶ میلیون"
                    icon="◈"
                />
            </div>

            {/* Charts */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 'var(--spacing-lg)', marginBottom: 'var(--spacing-xl)' }}>
                <Chart
                    data={chartData}
                    type="bar"
                    title="رزروهای هفته جاری"
                />
                <Chart
                    data={chartData}
                    type="line"
                    title="روند استفاده"
                />
            </div>

            {/* Recent Activities */}
            <div className="card">
                <h3 style={{ marginBottom: 'var(--spacing-md)', fontSize: '1.25rem', color: 'var(--text-primary)' }}>
                    آخرین فعالیت‌ها
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)' }}>
                    {recentActivities.map((activity, index) => (
                        <div
                            key={index}
                            style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                padding: 'var(--spacing-sm)',
                                background: 'var(--bg-tertiary)',
                                borderRadius: 'var(--radius-md)',
                                borderRight: '3px solid var(--accent-gold)'
                            }}
                        >
                            <div>
                                <div style={{ fontWeight: '600', color: 'var(--text-primary)' }}>
                                    {activity.user}
                                </div>
                                <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                                    {activity.action}
                                </div>
                            </div>
                            <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                                {activity.time}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}
