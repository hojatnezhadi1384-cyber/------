import { useState } from 'react';
import Navbar from '../../components/Navbar';
import DataTable from '../../components/DataTable';
import Modal from '../../components/Modal';

export default function UserManagement() {
    const [users, setUsers] = useState([
        { id: 1, name: 'علی احمدی', email: 'ali@example.com', role: 'کاربر', status: 'فعال', createdAt: '۱۴۰۲/۰۸/۱۵' },
        { id: 2, name: 'مریم کریمی', email: 'maryam@example.com', role: 'مدیر', status: 'فعال', createdAt: '۱۴۰۲/۰۷/۲۰' },
        { id: 3, name: 'رضا محمدی', email: 'reza@example.com', role: 'کاربر', status: 'غیرفعال', createdAt: '۱۴۰۲/۰۹/۰۱' },
        { id: 4, name: 'سارا رضایی', email: 'sara@example.com', role: 'کاربر', status: 'فعال', createdAt: '۱۴۰۲/۰۸/۲۸' }
    ]);

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const [formData, setFormData] = useState({ name: '', email: '', role: 'کاربر', status: 'فعال' });

    const columns = [
        { header: 'نام', field: 'name' },
        { header: 'ایمیل', field: 'email' },
        { header: 'نقش', field: 'role' },
        {
            header: 'وضعیت',
            render: (row) => (
                <span className={`status-badge ${row.status === 'فعال' ? 'status-active' : 'status-inactive'}`}>
                    {row.status}
                </span>
            )
        },
        { header: 'تاریخ ثبت', field: 'createdAt' }
    ];

    const handleEdit = (user) => {
        setEditingUser(user);
        setFormData({ name: user.name, email: user.email, role: user.role, status: user.status });
        setIsModalOpen(true);
    };

    const handleDelete = (user) => {
        if (confirm(`آیا از حذف ${user.name} اطمینان دارید؟`)) {
            setUsers(users.filter(u => u.id !== user.id));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editingUser) {
            setUsers(users.map(u => u.id === editingUser.id ? { ...u, ...formData } : u));
        } else {
            setUsers([...users, { id: Date.now(), ...formData, createdAt: new Date().toLocaleDateString('fa-IR') }]);
        }
        setIsModalOpen(false);
        setEditingUser(null);
        setFormData({ name: '', email: '', role: 'کاربر', status: 'فعال' });
    };

    return (
        <>
            <Navbar />

            <div className="admin-header">
                <div>
                    <h1 className="page-title">مدیریت کاربران</h1>
                    <p className="page-subtitle">مشاهده و مدیریت تمام کاربران سیستم</p>
                </div>
                <button
                    onClick={() => {
                        setEditingUser(null);
                        setFormData({ name: '', email: '', role: 'کاربر', status: 'فعال' });
                        setIsModalOpen(true);
                    }}
                    className="btn"
                >
                    ● افزودن کاربر جدید
                </button>
            </div>

            <DataTable
                columns={columns}
                data={users}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />

            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title={editingUser ? 'ویرایش کاربر' : 'افزودن کاربر جدید'}
            >
                <form onSubmit={handleSubmit} className="form" style={{ maxWidth: '100%' }}>
                    <div className="form-group">
                        <label className="label">نام و نام خانوادگی</label>
                        <input
                            type="text"
                            className="input"
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="label">ایمیل</label>
                        <input
                            type="email"
                            className="input"
                            value={formData.email}
                            onChange={e => setFormData({ ...formData, email: e.target.value })}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="label">نقش</label>
                        <select
                            className="select"
                            value={formData.role}
                            onChange={e => setFormData({ ...formData, role: e.target.value })}
                        >
                            <option value="کاربر">کاربر</option>
                            <option value="مدیر">مدیر</option>
                            <option value="ادمین">ادمین</option>
                        </select>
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
                            {editingUser ? 'ذخیره تغییرات' : 'افزودن کاربر'} ►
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
