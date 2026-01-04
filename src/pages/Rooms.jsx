import { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import RoomCard from '../components/RoomCard';

export default function Rooms() {
    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(true);

    // Filter States
    const [searchTerm, setSearchTerm] = useState('');
    const [minCapacity, setMinCapacity] = useState(0);
    const [selectedFeatures, setSelectedFeatures] = useState([]);

    const toggleFeature = (feature) => {
        setSelectedFeatures(prev =>
            prev.includes(feature)
                ? prev.filter(f => f !== feature)
                : [...prev, feature]
        );
    };

    const filteredRooms = rooms.filter(room => {
        const matchesSearch = room.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCapacity = room.capacity >= minCapacity;
        const matchesFeatures = selectedFeatures.every(f => room.features && room.features.includes(f));
        return matchesSearch && matchesCapacity && matchesFeatures;
    });

    useEffect(() => {
        // تلاش برای دریافت از API
        fetch('http://localhost:3000/rooms', { credentials: 'include' })
            .then(res => res.json())
            .then(data => {
                setRooms(data);
                setLoading(false);
            })
            .catch(() => {
                // در صورت عدم دسترسی به API، داده‌های نمونه نمایش داده می‌شود
                const mockRooms = [
                    {
                        id: 1,
                        name: 'سالن کنفرانس A',
                        capacity: 20,
                        features: ['پروژکتور', 'وایت‌برد', 'سیستم صوتی', 'Wi-Fi']
                    },
                    {
                        id: 2,
                        name: 'اتاق جلسات B',
                        capacity: 8,
                        features: ['تلویزیون', 'وایت‌برد', 'Wi-Fi']
                    },
                    {
                        id: 3,
                        name: 'فضای همکاری C',
                        capacity: 12,
                        features: ['میزهای قابل تنظیم', 'پریز برق', 'Wi-Fi']
                    },
                    {
                        id: 4,
                        name: 'اتاق مدیریت',
                        capacity: 6,
                        features: ['میز کنفرانس', 'تلفن', 'Wi-Fi']
                    },
                    {
                        id: 5,
                        name: 'سالن آموزش',
                        capacity: 30,
                        features: ['پروژکتور', 'صندلی‌های راحت', 'تابلو', 'Wi-Fi']
                    },
                    {
                        id: 6,
                        name: 'فضای خلاق',
                        capacity: 10,
                        features: ['وایت‌برد شیشه‌ای', 'کوشن', 'Wi-Fi']
                    }
                ];
                setRooms(mockRooms);
                setLoading(false);
            });
    }, []);

    return (
        <>
            <Navbar />
            <div className="page-header">
                <h1 className="page-title">اتاق‌های موجود</h1>
                <p className="page-subtitle">لیست تمامی فضاهای قابل رزرو</p>
            </div>

            {loading ? (
                <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
                    در حال بارگذاری...
                </div>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '2rem' }}>
                    {/* Filters Sidebar */}
                    <div className="card" style={{ height: 'fit-content' }}>
                        <h3 className="card-title">🔍 فیلتر پیشرفته</h3>

                        <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                            <label className="label">جستجو</label>
                            <input
                                type="text"
                                className="input"
                                placeholder="نام اتاق..."
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                            />
                        </div>

                        <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                            <label className="label">حداقل ظرفیت: {minCapacity} نفر</label>
                            <input
                                type="range"
                                min="0"
                                max="50"
                                value={minCapacity}
                                onChange={e => setMinCapacity(parseInt(e.target.value))}
                                style={{ width: '100%', accentColor: 'var(--primary)' }}
                            />
                        </div>

                        <div className="form-group">
                            <label className="label">امکانات</label>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                {['پروژکتور', 'سیستم صوتی', 'وایت‌برد', 'Wi-Fi'].map(feature => (
                                    <label key={feature} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '0.9rem' }}>
                                        <input
                                            type="checkbox"
                                            checked={selectedFeatures.includes(feature)}
                                            onChange={() => toggleFeature(feature)}
                                            style={{ width: '16px', height: '16px', accentColor: 'var(--primary)' }}
                                        />
                                        {feature}
                                    </label>
                                ))}
                            </div>
                        </div>

                        <button
                            className="btn btn-secondary"
                            style={{ width: '100%', marginTop: '1.5rem', fontSize: '0.9rem' }}
                            onClick={() => {
                                setSearchTerm('');
                                setMinCapacity(0);
                                setSelectedFeatures([]);
                            }}
                        >
                            پاک کردن فیلترها ✕
                        </button>
                    </div>

                    {/* Rooms Grid */}
                    <div>
                        {filteredRooms.length === 0 ? (
                            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)', border: '2px dashed var(--border-color)', borderRadius: 'var(--radius-lg)' }}>
                                هیچ اتاقی با این مشخصات پیدا نشد.
                            </div>
                        ) : (
                            <div className="rooms-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
                                {filteredRooms.map(room => (
                                    <RoomCard key={room.id} room={room} />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </>
    );
}
