import { useState } from 'react';
import Navbar from '../components/Navbar';

export default function Tasks() {
    const [tasks] = useState([
        { id: 1, title: 'طراحی داشبورد جدید', status: 'done' },
        { id: 2, title: 'رفع باگ سیستم رزرو', status: 'doing' },
        { id: 3, title: 'ایجاد سکیمای دیتابیس', status: 'done' },
        { id: 4, title: 'پیاده‌سازی سیستم نوتیفیکیشن', status: 'todo' },
        { id: 5, title: 'بهینه‌سازی رابط کاربری', status: 'doing' },
        { id: 6, title: 'تست یونیت‌ها', status: 'todo' }
    ]);

    const getStatusLabel = (status) => {
        const labels = {
            'todo': '⏳ در انتظار',
            'doing': '🔄 در حال انجام',
            'done': '✓ انجام شده'
        };
        return labels[status] || status;
    };

    return (
        <>
            <Navbar />
            <div className="page-header">
                <h1 className="page-title">وظایف من</h1>
                <p className="page-subtitle">مدیریت وظایف و پروژه‌ها</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--spacing-lg)' }}>
                {/* در انتظار */}
                <div>
                    <h3 style={{
                        marginBottom: 'var(--spacing-md)',
                        color: 'var(--text-muted)',
                        fontSize: '1.125rem',
                        fontWeight: '600'
                    }}>
                        ◷ در انتظار
                    </h3>
                    <ul className="task-list">
                        {tasks.filter(t => t.status === 'todo').map(task => (
                            <li key={task.id} className="task-item todo">
                                {task.title}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* در حال انجام */}
                <div>
                    <h3 style={{
                        marginBottom: 'var(--spacing-md)',
                        color: 'var(--warning)',
                        fontSize: '1.125rem',
                        fontWeight: '600'
                    }}>
                        ◐ در حال انجام
                    </h3>
                    <ul className="task-list">
                        {tasks.filter(t => t.status === 'doing').map(task => (
                            <li key={task.id} className="task-item doing">
                                {task.title}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* انجام شده */}
                <div>
                    <h3 style={{
                        marginBottom: 'var(--spacing-md)',
                        color: 'var(--success)',
                        fontSize: '1.125rem',
                        fontWeight: '600'
                    }}>
                        ✓ انجام شده
                    </h3>
                    <ul className="task-list">
                        {tasks.filter(t => t.status === 'done').map(task => (
                            <li key={task.id} className="task-item done">
                                {task.title}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </>
    );
}
