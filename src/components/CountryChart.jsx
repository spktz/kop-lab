import { Card, FormField, Select, SeriesChart, Text } from '../ui';
import { useDashboardStore } from '../store/dashboard';

const chartTypes = [
    { value: 'bar', label: 'Стовпчиковий' },
    { value: 'line', label: 'Лінійний' },
];

export function CountryChart({ countries }) {
    const type = useDashboardStore(state => state.chartType);
    const setType = useDashboardStore(state => state.setChartType);
    const data = [...countries].sort((a, b) => b.cases - a.cases).slice(0, 10);
    return (
        <Card>
            <Text as="h2" variant="title">Кількість випадків у перших 10 країнах за вибраними фільтрами</Text>
            <FormField inline label="Тип графіка" htmlFor="chart-type">
                <Select id="chart-type" options={chartTypes} value={type}
                    onChange={event => setType(event.target.value)} />
            </FormField>
            <SeriesChart data={data} type={type} categoryKey="country" valueKey="cases" label="Випадки" />
        </Card>
    );
}
