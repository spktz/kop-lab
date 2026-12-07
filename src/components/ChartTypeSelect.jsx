export function ChartTypeSelect({ value, onChange }) {
    return (
        <label>
            Тип графіка{' '}
            <select className="filter-select" value={value} onChange={(event) => onChange(event.target.value)}>
                <option value="bar">Стовпчиковий</option>
                <option value="line">Лінійний</option>
            </select>
        </label>
    );
}
