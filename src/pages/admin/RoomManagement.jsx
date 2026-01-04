import { useState } from 'react';
import Navbar from '../../components/Navbar';
import DataTable from '../../components/DataTable';
import Modal from '../../components/Modal';

export default function RoomManagement() {
    const [rooms, setRooms] = useState([
        { id: 1, name: 'سالن کنفرانس A', capacity: 20, features: ['پروژکتور', 'وایت‌برد', 'Wi-Fi'], status: 'فعال' },
        { id: 2, name: 'اتاق جلسات B', capacity: 8, features: ['تلویزیون', 'Wi-Fi'], status: 'فعال' },
        { id: 3, name: 'فضای همکاری C', capacity: 12, features: ['میز کار', 'Wi-Fi'], status: 'فعال' },
        { id: 4, name: 'اتاق مدیریت', capacity: 6, features: ['میز کنفرانس', 'تلفن'], status: 'غیرفعال' }
    ]);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingRoom, setEditingRoom] = useState(null);
    const [formData, setFormData] = useState({ name: '', capacity: '', features: '', status: 'فعال' });

    const columns = [
        { header: 'نام اتاق', field: 'name' },
        { header: 'ظرفیت', field: 'capacity' },
        {
            header: 'امکانات',
            render: (row) => (
                <div style={{ display: 'flex', gap: '0.25rem', flexWrap: 'wrap' }}>
                    {row.features.slice(0, 2).map((f, i) => (
                        <span key={i} className="feature-badge" style={{ fontSize: '0.75rem' }}>{f}</span>
                    ))}
                    {row.features.length > 2 && <span style={{ color: 'var(--text-muted)' }}>+{row.features.length - 2}</span>}
                </div>
            )
        },
        {
            header: 'وضعیت',
            render: (row) => (
                <span className={`status-badge ${row.status === 'فعال' ? 'status-active' : 'status-inactive'}`}>
                    {row.status}
                </span>
            )
        }
    ];

    const handleEdit = (room) => {
        setEditingRoom(room);
        setFormData({
            name: room.name,
            capacity: room.capacity,
            features: room.features.join(', '),
            status: room.status
        });
        setIsModalOpen(true);
    };

    const handleDelete = (room) => {
        if (confirm(`آیا از حذف ${room.name} اطمینان دارید؟`)) {
            setRooms(rooms.filter(r => r.id !== room.id));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const roomData = {
            ...formData,
            capacity: parseInt(formData.capacity),
            features: formData.features.split(',').map(f => f.trim()).filter(f => f)
        };

        if (editingRoom) {
            setRooms(rooms.map(r => r.id === editingRoom.id ? { ...r, ...roomData } : r));
        } else {
            setRooms([...rooms, { id: Date.now(), ...roomData }]);
        }
        setIsModalOpen(false);
        setEditingRoom(null);
        setFormData({ name: '', capacity: '', features: '', status: 'فعال' });
    };

    return (
        <>
            <Navbar />

            <div className="admin-header">
                <div>
                    <h1 className="page-title">مدیریت اتاق‌ها</h1>
                    <p className="page-subtitle">مشاهده و مدیریت تمام فضاهای کاری</p>
                </div>
                <button
                    onClick={() => {
                        setEditingRoom(null);
                        setFormData({ name: '', capacity: '', features: '', status: 'فعال' });
                        setIsModalOpen(true);
                    }}
                    className="btn"
                >
                    ▦ افزودن اتاق جدید
                </button>
            </div>

            <DataTable
                columns={columns}
                data={rooms}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={editingRoom ? 'ویرایش اتاق' : 'افزودن اتاق جدید'}
            >
                <form onSubmit={handleSubmit} className="form" style={{ maxWidth: '100%' }}>
                    <div className="form-group">
                        <label className="label">نام اتاق</label>
                        <input
                            type="text"
                            className="input"
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="label">ظرفیت (تعداد نفرات)</label>
                        <input
                            type="number"
                            className="input"
                            value={formData.capacity}
                            onChange={e => setFormData({ ...formData, capacity: e.target.value })}
                            required
                            min="1"
                        />
                    </div>

                    <div className="form-group">
                        <label className="label">امکانات (با کاما جدا کنید)</label>
                        <input
                            type="text"
                            className="input"
                            value={formData.features}
                            onChange={e => setFormData({ ...formData, features: e.target.value })}
                            placeholder="مثال: پروژکتور, وایت‌برد, Wi-Fi"
                        />
                    </div>

                    <div className="form-group">
                        <label className="label">وضعیت</label>
                        <select
                            className="select"
                            value={formData.status}
                            onChange={e => setFormData({ ...formData, status: e.target.value })}
                        >
                            <option value="فعال">فعال</option>
                            <option value="غیرفعال">غیرفعال</option>
                        </select>
                    </div>

                    <div style={{ display: 'flex', gap: 'var(--spacing-md)', marginTop: 'var(--spacing-md)' }}>
                        <button type="submit" className="btn" style={{ flex: 1 }}>
                            {editingRoom ? 'ذخیره تغییرات' : 'افزودن اتاق'} ►
                        </button>
                        <button
                            type="button"
                            onClick={() => setIsModalOpen(false)}
                            className="btn btn-secondary"
                            style={{ flex: 1 }}
                        >
                            انصراف
                        </button>
                    </div>
                </form>
            </Modal>
        </>
    );
}
