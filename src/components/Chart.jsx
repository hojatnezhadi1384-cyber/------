export default function Chart({ data, type = 'bar', title }) {
    const maxValue = Math.max(...data.map(d => d.value));
    const chartHeight = 200;

    return (
        <div className="chart-container">
            {title && <h3 className="chart-title">{title}</h3>}

            {type === 'bar' && (
                <div className="chart-bar">
                    {data.map((item, index) => (
                        <div key={index} className="bar-item">
                            <div
                                className="bar"
                                style={{
                                    height: `${(item.value / maxValue) * chartHeight}px`,
                                    background: 'var(--accent-gradient)'
                                }}
                            >
                                <span className="bar-value">{item.value}</span>
                            </div>
                            <span className="bar-label">{item.label}</span>
                        </div>
                    ))}
                </div>
            )}

            {type === 'line' && (
                <div className="chart-line" style={{ height: `${chartHeight}px` }}>
                    <svg width="100%" height={chartHeight}>
                        <polyline
                            points={data.map((item, i) =>
                                `${(i / (data.length - 1)) * 100}%,${chartHeight - (item.value / maxValue) * chartHeight}`
                            ).join(' ')}
                            fill="none"
                            stroke="var(--accent-gold)"
                            strokeWidth="3"
                        />
                        {data.map((item, i) => (
                            <circle
                                key={i}
                                cx={`${(i / (data.length - 1)) * 100}%`}
                                cy={chartHeight - (item.value / maxValue) * chartHeight}
                                r="5"
                                fill="var(--accent-gold)"
                            />
                        ))}
                    </svg>
                    <div className="line-labels">
                        {data.map((item, i) => (
                            <span key={i} className="line-label">{item.label}</span>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
