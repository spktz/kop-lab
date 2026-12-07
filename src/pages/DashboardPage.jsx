import { useContext } from 'react';
import { useWatch } from 'react-hook-form';
import { FiltersContext } from '../context/FiltersContext';
import { SEARCH_DEBOUNCE_MS } from '../constants/filters';
import { useDebounce } from '../hooks/useDebounce';
import { useFetch } from '../hooks/useFetch';
import { fetchDashboardData } from '../services/api';
import { FilterPanel } from '../components/FilterPanel';
import { KpiCard } from '../components/KpiCard';
import { Counter } from '../components/Counter';
import { Toggle } from '../components/Toggle';
import { CountryTable } from '../components/CountryTable';

export function DashboardPage() {
    const { control } = useContext(FiltersContext);
    const filters = useWatch({ control });
    const debouncedFilters = useDebounce(filters, SEARCH_DEBOUNCE_MS);

    const { data, loading, error } = useFetch(fetchDashboardData, debouncedFilters);

    const globalKpi = data?.kpi || [];
    const countries = data?.countries || [];

    return (
        <>
            <FilterPanel />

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
        </>
    );
}
