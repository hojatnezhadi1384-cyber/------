import { useState } from 'react';
import Navbar from '../../components/Navbar';
import DataTable from '../../components/DataTable';

export default function ReservationManagement() {
    const [reservations, setReservations] = useState([
        { id: 1, user: 'علی احمدی', room: 'سالن کنفرانس A', date: '۱۴۰۲/۱۰/۱۵', time: '۱۰:۰۰ - ۱۲:۰۰', status: 'تایید شده' },
        { id: 2, user: 'مریم کریمی', room: 'اتاق جلسات B', date: '۱۴۰۲/۱۰/۱۶', time: '۱۴:۰۰ - ۱۶:۰۰', status: 'در انتظار' },
        { id: 3, user: 'رضا محمدی', room: 'فضای خلاق', date: '۱۴۰۲/۱۰/۱۷', time: '۰۹:۰۰ - ۱۱:۰۰', status: 'لغو شده' },
        { id: 4, user: 'سارا رضایی', room: 'سالن کنفرانس A', date: '۱۴۰۲/۱۰/۱۸', time: '۱۳:۰۰ - ۱۵:۰۰', status: 'تایید شده' }
    ]);

    const columns = [
        { header: 'کاربر', field: 'user' },
        { header: 'اتاق', field: 'room' },
        { header: 'تاریخ', field: 'date' },
        { header: 'ساعت', field: 'time' },
        {
            header: 'وضعیت',
            render: (row) => {
                const statusClasses = {
                    'تایید شده': 'status-active',
                    'در انتظار': 'status-pending',
                    'لغو شده': 'status-cancelled'
                };
                return (
                    <span className={`status-badge ${statusClasses[row.status]}`}>
                        {row.status}
                    </span>
                );
            }
        }
    ];

    const handleApprove = (reservation) => {
        setReservations(reservations.map(r =>
            r.id === reservation.id ? { ...r, status: 'تایید شده' } : r
        ));
    };

    const handleCancel = (reservation) => {
        if (confirm(`آیا از لغو این رزرو اطمینان دارید؟`)) {
            setReservations(reservations.map(r =>
                r.id === reservation.id ? { ...r, status: 'لغو شده' } : r
            ));
        }
    };

    return (
        <>
            <Navbar />

            <div className="page-header">
                <h1 className="page-title">مدیریت رزروها</h1>
                <p className="page-subtitle">مشاهده و مدیریت تمام رزروهای سیستم</p>
            </div>

            <div style={{ marginBottom: 'var(--spacing-lg)', display: 'flex', gap: 'var(--spacing-md)' }}>
                <select className="select" style={{ maxWidth: '200px' }}>
                    <option value="">همه وضعیت‌ها</option>
                    <option value="confirmed">تایید شده</option>
                    <option value="pending">در انتظار</option>
                    <option value="cancelled">لغو شده</option>
                </select>
                <input
                    type="date"
                    className="input"
                    style={{ maxWidth: '200px' }}
                    placeholder="فیلتر بر اساس تاریخ"
                />
            </div>

            <div className="data-table-container">
                <div className="table-wrapper">
                    <table className="data-table">
                        <thead>
                            <tr>
                                {columns.map((col, index) => (
                                    <th key={index}>{col.header}</th>
                                ))}
                                <th>عملیات</th>
                            </tr>
                        </thead>
                        <tbody>
                            {reservations.map((row) => (
                                <tr key={row.id}>
                                    {columns.map((col, colIndex) => (
                                        <td key={colIndex}>
                                            {col.render ? col.render(row) : row[col.field]}
                                        </td>
                                    ))}
                                    <td>
                                        <div className="table-actions">
                                            {row.status === 'در انتظار' && (
                                                <button
                                                    onClick={() => handleApprove(row)}
                                                    className="btn-icon"
                                                    style={{ color: 'var(--success)', borderColor: 'var(--success)' }}
                                                    title="تایید"
                                                >
                                                    ✓
                                                </button>
                                            )}
                                            {row.status !== 'لغو شده' && (
                                                <button
                                                    onClick={() => handleCancel(row)}
                                                    className="btn-icon btn-icon-delete"
                                                    title="لغو رزرو"
                                                >
                                                    ✕
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}
