import { useState } from 'react';
import { DEFAULT_FILTERS, SEARCH_DEBOUNCE_MS } from './constants/filters';
import { useDebounce } from './hooks/useDebounce';
import { useFetch } from './hooks/useFetch';
import { fetchDashboardData } from './services/api';
import { FilterPanel } from './components/FilterPanel';
import { KpiCard } from './components/KpiCard';
import { Counter } from './components/Counter';
import { Toggle } from './components/Toggle';
import { CountryTable } from './components/CountryTable';
import './App.css';

export default function App() {
    const [filters, setFilters] = useState(DEFAULT_FILTERS);
    const debouncedFilters = useDebounce(filters, SEARCH_DEBOUNCE_MS);

    const { data, loading, error } = useFetch(fetchDashboardData, debouncedFilters);

    const globalKpi = data?.kpi || [];
    const countries = data?.countries || [];

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <h1>Дашборд епідеміологічної статистики</h1>
            </header>

            <FilterPanel onFilterChange={setFilters} />

            {loading && (
                <div className="status-card loading-state">
                    Отримання актуальних даних з сервера disease.sh...
                </div>
            )}

            {!loading && error && (
                <div className="status-card error-state">
                    <strong>Помилка завантаження:</strong> {error}
                    <p>Перевірте з'єднання з мережею або спробуйте змінити параметри пошуку.</p>
                </div>
            )}

            {!loading && !error && (
                <>
                    <section className="kpi-grid">
                        {globalKpi.map((kpi) => (
                            <KpiCard
                                key={kpi.id}
                                title={kpi.title}
                                value={kpi.value}
                                change={kpi.change}
                                isPositive={kpi.isPositive}
                            />
                        ))}
                    </section>

                    <section className="widgets-grid">
                        <Counter />
                        <Toggle />
                    </section>

                    <section className="list-section">
                        {countries.length === 0 ? (
                            <div className="status-card empty-state">
                                За обраними фільтрами країн не знайдено. Спробуйте змінити критерії або натисніть «Скинути фільтри».
                            </div>
                        ) : (
                            <CountryTable countries={countries} />
                        )}
                    </section>
                </>
            )}
        </div>
    );
}