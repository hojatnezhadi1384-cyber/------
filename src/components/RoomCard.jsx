export default function RoomCard({ room }) {
    return (
        <div className="room-card">
            <h3 className="room-name">{room.name}</h3>
            <div className="room-details">
                <p>● ظرفیت: {room.capacity} نفر</p>
            </div>
            {room.features && room.features.length > 0 && (
                <div className="room-features">
                    {room.features.map((feature, index) => (
                        <span key={index} className="feature-badge">
                            {feature}
                        </span>
                    ))}
                </div>
            )}

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--accent-gold)' }}>
                    <span>★</span>
                    <span style={{ fontWeight: 'bold' }}>{room.rating || '4.5'}</span>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>({room.reviews || 12} نظر)</span>
                </div>
                <button style={{ background: 'none', border: 'none', color: 'var(--primary)', fontSize: '0.9rem', cursor: 'pointer' }}>
                    مشاهده نظرات
                </button>
            </div>

            <button className="btn" style={{ width: '100%', marginTop: '1rem' }}>
                رزرو اتاق
            </button>
        </div>
    );
}
