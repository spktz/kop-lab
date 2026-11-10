import { useState } from 'react';

export function CountryTable({ countries = [] }) {
    const [selectedContinent, setSelectedContinent] = useState('All');
    const [sortField, setSortField] = useState('cases'); // Початкове сортування за кількістю випадків
    const [sortOrder, setSortOrder] = useState('desc');
    const continents = ['All', ...new Set(countries.map(item => item.continent).filter(Boolean))];

    const filteredCountries = selectedContinent === 'All'
        ? countries
        : countries.filter(item => item.continent === selectedContinent);

    const sortedCountries = [...filteredCountries].sort((a, b) => {
        let aValue = a[sortField];
        let bValue = b[sortField];

        if (typeof aValue === 'string') {
            return sortOrder === 'asc'
                ? aValue.localeCompare(bValue)
                : bValue.localeCompare(aValue);
        }

        return sortOrder === 'asc' ? aValue - bValue : bValue - aValue;
    });

    const handleSort = (field) => {
        if (sortField === field) {
            setSortOrder(prev => (prev === 'asc' ? 'desc' : 'asc'));
        } else {
            setSortField(field);
            setSortOrder('desc');
        }
    };

    const getSortIcon = (field) => {
        if (sortField !== field) return ' ↕';
        return sortOrder === 'asc' ? ' ↑' : ' ↓';
    };

    return (
        <div className="widget-card full-width">
            <div className="widget-header">
                <h3>Статистика по країнах ({sortedCountries.length})</h3>

                <select
                    value={selectedContinent}
                    onChange={(e) => setSelectedContinent(e.target.value)}
                    className="filter-select"
                >
                    {continents.map(continent => (
                        <option key={continent} value={continent}>
                            {continent === 'All' ? 'Усі континенти' : continent}
                        </option>
                    ))}
                </select>
            </div>

            <table className="data-table">
                <thead>
                <tr>
                    <th onClick={() => handleSort('country')} style={{ cursor: 'pointer' }}>
                        Країна{getSortIcon('country')}
                    </th>
                    <th onClick={() => handleSort('continent')} style={{ cursor: 'pointer' }}>
                        Континент{getSortIcon('continent')}
                    </th>
                    <th onClick={() => handleSort('cases')} style={{ cursor: 'pointer' }}>
                        Захворіло{getSortIcon('cases')}
                    </th>
                    <th onClick={() => handleSort('recovered')} style={{ cursor: 'pointer' }}>
                        Одужало{getSortIcon('recovered')}
                    </th>
                    <th onClick={() => handleSort('deaths')} style={{ cursor: 'pointer' }}>
                        Померло{getSortIcon('deaths')}
                    </th>
                    <th onClick={() => handleSort('active')} style={{ cursor: 'pointer' }}>
                        Активні{getSortIcon('active')}
                    </th>
                </tr>
                </thead>
                <tbody>
                {sortedCountries.map((item) => (
                    <tr key={item.id}>
                        <td><strong>{item.country}</strong></td>
                        <td>{item.continent}</td>
                        <td>{item.cases ? item.cases.toLocaleString() : 0}</td>
                        <td>{item.recovered ? item.recovered.toLocaleString() : 0}</td>
                        <td>{item.deaths ? item.deaths.toLocaleString() : 0}</td>
                        <td>{item.active ? item.active.toLocaleString() : 0}</td>
                    </tr>
                ))}
                </tbody>
            </table>
            </div>
    );
}