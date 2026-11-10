import { useState, useEffect } from 'react';
import { fetchGlobalKpiData, fetchCountriesData } from './services/api';
import { KpiCard } from './components/KpiCard';
import { Counter } from './components/Counter';
import { Toggle } from './components/Toggle';
import { CountryTable } from './components/CountryTable';
import './App.css';

export default function App() {
    const [globalKpi, setGlobalKpi] = useState([]);
    const [countries, setCountries] = useState([]);

    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function loadDashboardData() {
            try {
                setIsLoading(true);
                setError(null);

                const [kpiData, countriesData] = await Promise.all([
                    fetchGlobalKpiData(),
                    fetchCountriesData()
                ]);

                setGlobalKpi(kpiData);
                setCountries(countriesData);
            } catch (err) {
                setError(err.message || 'Не вдалося завантажити дані з сервера');
            } finally {
                setIsLoading(false);
            }
        }

        loadDashboardData();
    }, []);

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <h1>Дашборд епідеміологічної статистики</h1>
                <p>Джерело даних: disease.sh (Real API) | КОП Лабораторна #2</p>
            </header>

            {isLoading && (
                <div className="status-card loading-state">
                     Отримання актуальних даних з сервера disease.sh...
                </div>
            )}

            {!isLoading && error && (
                <div className="status-card error-state">
                     <strong>Помилка завантаження:</strong> {error}
                    <p>Перевірте з'єднання з мережею або спробуйте пізніше.</p>
                </div>
            )}

            {!isLoading && !error && (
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
                                Дані про країни відсутні або список порожній.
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