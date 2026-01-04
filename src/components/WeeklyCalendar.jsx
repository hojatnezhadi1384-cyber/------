import { useState } from 'react';

export default function WeeklyCalendar({ onSelectSlot }) {
    const days = ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنج‌شنبه'];
    const hours = Array.from({ length: 9 }, (_, i) => i + 9); // 9:00 to 17:00

    // داده‌های نمونه برای وضعیت رزروها
    // در سیستم واقعی این‌ها از API خوانده می‌شوند
    const [events] = useState([
        { day: 0, hour: 10, title: 'جلسه تیم فنی', type: 'meeting' },
        { day: 2, hour: 14, title: 'مصاحبه کاری', type: 'interview' },
        { day: 3, hour: 11, title: 'ناهار تیمی', type: 'break' },
    ]);

    const getEvent = (dayIndex, hour) => {
        return events.find(e => e.day === dayIndex && e.hour === hour);
    };

    return (
        <div className="calendar-container" style={{
            background: 'var(--card-bg)',
            borderRadius: 'var(--radius-lg)',
            padding: '1.5rem',
            marginTop: '2rem',
            overflowX: 'auto',
            border: '1px solid var(--border-color)'
        }}>
            <div style={{ display: 'grid', gridTemplateColumns: '80px repeat(6, 1fr)', gap: '1px', minWidth: '800px' }}>
                {/* Header Row */}
                <div style={{ padding: '1rem' }}></div> {/* Empty corner */}
                {days.map(day => (
                    <div key={day} style={{
                        padding: '1rem',
                        textAlign: 'center',
                        fontWeight: 'bold',
                        color: 'var(--text-secondary)',
                        borderBottom: '1px solid var(--border-color)'
                    }}>
                        {day}
                    </div>
                ))}

                {/* Time Rows */}
                {hours.map(hour => (
                    <>
                        <div key={`h-${hour}`} style={{
                            padding: '1rem',
                            textAlign: 'center',
                            color: 'var(--text-muted)',
                            fontSize: '0.9rem',
                            borderRight: '1px solid var(--border-color)',
                            transform: 'translateY(-50%)' // Align time with grid line
                        }}>
                            {hour}:00
                        </div>
                        {days.map((_, dayIndex) => {
                            const event = getEvent(dayIndex, hour);
                            return (
                                <div
                                    key={`${dayIndex}-${hour}`}
                                    onClick={() => !event && onSelectSlot(dayIndex, hour)}
                                    style={{
                                        height: '80px',
                                        border: '1px solid var(--border-dim)',
                                        borderRadius: 'var(--radius-sm)',
                                        margin: '2px',
                                        padding: '0.5rem',
                                        cursor: event ? 'default' : 'pointer',
                                        background: event
                                            ? 'rgba(59, 130, 246, 0.15)'
                                            : 'transparent',
                                        borderLeft: event ? '3px solid var(--primary)' : '1px solid var(--border-dim)',
                                        transition: 'all 0.2s',
                                        position: 'relative'
                                    }}
                                    onMouseEnter={(e) => !event && (e.currentTarget.style.background = 'rgba(255,255,255,0.03)')}
                                    onMouseLeave={(e) => !event && (e.currentTarget.style.background = 'transparent')}
                                >
                                    {event ? (
                                        <div style={{ fontSize: '0.85rem', color: 'var(--text-primary)' }}>
                                            {event.title}
                                        </div>
                                    ) : (
                                        <div style={{
                                            opacity: 0,
                                            height: '100%',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            color: 'var(--primary)',
                                            fontSize: '1.5rem'
                                        }}
                                            className="hover-plus"
                                        >
                                            +
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </>
                ))}
            </div>
            <style>{`
                .hover-plus:hover { opacity: 1 !important; }
            `}</style>
        </div>
    );
}
