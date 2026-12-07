import { ChartTypeSelect } from './ChartTypeSelect';
import { BarChart, Bar, LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { useDashboardStore } from '../store/dashboard';

export function Chart({ data, type }) {
    const ChartComponent = type === 'bar' ? BarChart : LineChart;
    return <ResponsiveContainer width="100%" height={320}>
        <ChartComponent data={data} margin={{ top: 20, right: 20, bottom: 45, left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="country" angle={-30} textAnchor="end" interval={0} height={75} />
            <YAxis width={85} />
            <Tooltip />
            {type === 'bar' ? <Bar dataKey="cases" name="Випадки" fill="#3f6b4a" /> : <Line dataKey="cases" name="Випадки" stroke="#3f6b4a" />}
        </ChartComponent>
    </ResponsiveContainer>;
}

export function CountryChart({ countries }) {
    const chartType = useDashboardStore((state) => state.chartType);
    const setChartType = useDashboardStore((state) => state.setChartType);
    const data = [...countries].sort((a, b) => b.cases - a.cases).slice(0, 10);
    return <section className="widget-card chart-section">
        <h3>Кількість випадків у перших 10 країнах за вибраними фільтрами</h3>
        <ChartTypeSelect value={chartType} onChange={setChartType} />
        <Chart data={data} type={chartType} />
    </section>;
}
