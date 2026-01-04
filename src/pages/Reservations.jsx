import { useState } from 'react';
import Navbar from '../components/Navbar';
import WeeklyCalendar from '../components/WeeklyCalendar';
import { useNotification } from '../context/NotificationContext';

export default function Reservations() {
    const { addNotification } = useNotification();
    const [selectedSlot, setSelectedSlot] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [room, setRoom] = useState('');

    // Convert day index to string
    const days = ['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنج‌شنبه'];

    const rooms = [
        'سالن کنفرانس A',
        'اتاق جلسات B',
        'فضای همکاری C',
        'اتاق مدیریت'
    ];

    const handleSlotSelect = (dayIndex, hour) => {
        setSelectedSlot({ dayIndex, hour });
        setShowModal(true);
    };

    const confirmReservation = () => {
        if (!room) return;

        // شبیه‌سازی عملیات رزرو موفق
        addNotification(`رزرو شما برای ${days[selectedSlot.dayIndex]} ساعت ${selectedSlot.hour}:00 ثبت شد.`, 'success');

        setShowModal(false);
        setRoom('');
        setSelectedSlot(null);
    };

    return (
        <>
            <Navbar />
            <div className="page-header">
                <h1 className="page-title">تقویم هوشمند رزرو</h1>
                <p className="page-subtitle">برای رزرو، روی بازه زمانی مورد نظر کلیک کنید</p>
            </div>

            <div style={{ overflowX: 'auto', paddingBottom: '2rem' }}>
                <WeeklyCalendar onSelectSlot={handleSlotSelect} />
            </div>

            {/* Reservation Modal */}
            {showModal && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'rgba(0,0,0,0.7)',
                    backdropFilter: 'blur(5px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 2000
                }}>
                    <div style={{
                        background: 'var(--card-bg)',
                        padding: '2rem',
                        borderRadius: 'var(--radius-lg)',
                        width: '400px',
                        border: '1px solid var(--border-color)',
                        boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
                    }}>
                        <h3 style={{ marginBottom: '1.5rem', fontSize: '1.5rem' }}>تکمیل رزرو</h3>

                        <div style={{ marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>
                            زمان انتخاب شده: <br />
                            <strong style={{ color: 'var(--primary)' }}>
                                {days[selectedSlot?.dayIndex]} ساعت {selectedSlot?.hour}:00
                            </strong>
                        </div>

                        <div className="form-group">
                            <label className="label">انتخاب اتاق</label>
                            <select
                                className="select"
                                value={room}
                                onChange={e => setRoom(e.target.value)}
                                autoFocus
                            >
                                <option value="">اتاق را انتخاب کنید...</option>
                                {rooms.map((r, index) => (
                                    <option key={index} value={r}>{r}</option>
                                ))}
                            </select>
                        </div>

                        <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                            <button
                                onClick={confirmReservation}
                                className="btn"
                                style={{ flex: 1 }}
                                disabled={!room}
                            >
                                تایید نهایی ✓
                            </button>
                            <button
                                onClick={() => setShowModal(false)}
                                className="btn btn-secondary"
                                style={{ flex: 1 }}
                            >
                                انصراف
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
