import { useDashboardStore } from '../store/dashboard';
import { useFetch } from '../hooks/useFetch';
import { fetchDashboardData } from '../services/api';
import { CountryChart } from '../components/CountryChart';
import { FilterPanel } from '../components/FilterPanel';
import { KpiGrid } from '../components/KpiGrid';
import { Counter } from '../components/Counter';
import { Toggle } from '../components/Toggle';
import { CountryTable } from '../components/CountryTable';
import { Layout, StatusCard, Text } from '../ui';

function CountryResults({ loading, error, countries }) {
    if (loading) return <StatusCard kind="loading" title="Отримання актуальних даних з сервера disease.sh..." />;
    if (error) {
        return (
            <StatusCard kind="error" title="Помилка завантаження">
                <Text>{error}</Text>
                <Text>Перевірте з’єднання з мережею або спробуйте змінити параметри пошуку.</Text>
            </StatusCard>
        );
    }
    if (!countries.length) {
        return (
            <StatusCard title="За обраними фільтрами країн не знайдено">
                <Text>Спробуйте змінити критерії або натисніть «Скинути фільтри».</Text>
            </StatusCard>
        );
    }
    return <CountryTable countries={countries} />;
}

export function DashboardPage() {
    const filters = useDashboardStore(state => state.filters);
    const { data, loading, error } = useFetch(fetchDashboardData, filters);
    const countries = data?.countries ?? [];
    return (
        <Layout>
            {data && (
                <>
                    <KpiGrid items={data.kpi} />
                    <Layout variant="widgets"><Counter /><Toggle /></Layout>
                    {countries.length > 0 && <CountryChart countries={countries} />}
                </>
            )}
            <FilterPanel />
            <CountryResults loading={loading} error={error} countries={countries} />
        </Layout>
    );
}
