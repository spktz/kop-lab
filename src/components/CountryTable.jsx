import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { FavoriteButton } from './FavoriteButton';

export function CountryTable({ countries = [] }) {
    const [sortField, setSortField] = useState('cases');
    const [sortOrder, setSortOrder] = useState('desc');
    const navigate = useNavigate();

    const sortedCountries = [...countries].sort((a, b) => {
        const aValue = a[sortField];
        const bValue = b[sortField];

        if (typeof aValue === 'string') {
            return sortOrder === 'asc'
                ? aValue.localeCompare(bValue)
                : bValue.localeCompare(aValue);
        }

        return sortOrder === 'asc' ? aValue - bValue : bValue - aValue;
    });

    const handleSort = (field) => {
        if (sortField === field) {
            setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
        } else {
            setSortField(field);
            setSortOrder('desc');
        }
    };

    const getSortIcon = (field) => {
        if (sortField !== field) return ' ↕';
        return sortOrder === 'asc' ? ' ↑' : ' ↓';
    };

    const handleRowClick = (id) => {
        navigate(`/country/${encodeURIComponent(id)}`);
    };

    return (
        <div className="widget-card full-width">
            <div className="widget-header">
                <h3>Статистика по країнах ({sortedCountries.length})</h3>
                <span className="table-hint">Натисніть на рядок для перегляду деталей</span>
            </div>

            <table className="data-table">
                <thead>
                <tr>
                    <th>Обране</th>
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
                    <tr
                        key={item.id}
                        onClick={() => handleRowClick(item.id)}
                        className="clickable-row"
                    >
                        <td onClick={(event) => event.stopPropagation()}><FavoriteButton id={item.id} /></td>
                        <td>
                            <Link
                                to={`/country/${encodeURIComponent(item.id)}`}
                                className="country-link"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <strong>{item.country}</strong>
                            </Link>
                        </td>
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