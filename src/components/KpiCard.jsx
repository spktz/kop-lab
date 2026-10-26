export function KpiCard({ title, value, change, isPositive }) {
    return (
        <div className="kpi-card">
            <span className="kpi-title">{title}</span>
            <div className="kpi-value">{value}</div>
            <div className={`kpi-change ${isPositive ? 'positive' : 'negative'}`}>
                {change} за останній тиждень
            </div>
        </div>
    );
}