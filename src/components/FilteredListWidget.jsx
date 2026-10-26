import { useState } from 'react';

export function FilteredListWidget({ countries = [] }) {
    const [selectedContinent, setSelectedContinent] = useState('All');

    const filteredCountries = selectedContinent === 'All'
        ? countries
        : countries.filter(item => item.continent === selectedContinent);

    return (
        <div className="widget-card full-width">
            <div className="widget-header">
                <h3>Статистика по країнах</h3>

                <select
                    value={selectedContinent}
                    onChange={(e) => setSelectedContinent(e.target.value)}
                    className="filter-select"
                >
                    <option value="All">Усі континенти</option>
                    <option value="Європа">Європа</option>
                    <option value="Азія">Азія</option>
                    <option value="Північна Америка">Північна Америка</option>
                    <option value="Південна Америка">Південна Америка</option>
                </select>
            </div>

            <table className="data-table">
                <thead>
                <tr>
                    <th>Країна</th>
                    <th>Континент</th>
                    <th>Захворіло</th>
                    <th>Одужало</th>
                </tr>
                </thead>
                <tbody>
                {filteredCountries.map((item) => (
                    <tr key={item.id}>
                        <td><strong>{item.country}</strong></td>
                        <td>{item.continent}</td>
                        <td>{item.cases.toLocaleString()}</td>
                        <td>{item.recovered.toLocaleString()}</td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}