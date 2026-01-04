export default function StatCard({ title, value, icon }) {
    return (
        <div className="stat-card">
            {icon && <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{icon}</div>}
            <div className="stat-title">{title}</div>
            <div className="stat-value">{value}</div>
        </div>
    );
}
