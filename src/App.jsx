import { globalKpiData, countriesData } from './data/mockData';
import { KpiCard } from './components/KpiCard';
import { CounterWidget } from './components/CounterWidget';
import { ToggleWidget } from './components/ToggleWidget';
import { FilteredListWidget } from './components/FilteredListWidget'; // Імпортуємо 4-й віджет
import './App.css';

export default function App() {
    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <h1>Дашборд епідеміологічної статистики</h1>
            </header>

            <section className="kpi-grid">
                {globalKpiData.map((kpi) => (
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
                <CounterWidget />
                <ToggleWidget />
            </section>

            <section className="list-section">
                <FilteredListWidget countries={countriesData} />
            </section>
        </div>
    );
}