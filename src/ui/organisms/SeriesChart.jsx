import {
    Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts';
import { chartTokens } from '../chartTokens';

export function SeriesChart({ data, type = 'bar', categoryKey, valueKey, label }) {
    const Chart = type === 'line' ? LineChart : BarChart;
    return (
        <div className="ui-chart" role="group" aria-label={label}>
            <ResponsiveContainer width="100%" height="100%">
                <Chart data={data}>
                    <CartesianGrid stroke={chartTokens.grid} strokeDasharray={chartTokens.gridDash} />
                    <XAxis dataKey={categoryKey} stroke={chartTokens.axis} height={chartTokens.xAxisHeight}
                        angle={chartTokens.labelAngle} textAnchor="end" />
                    <YAxis stroke={chartTokens.axis} width={chartTokens.yAxisWidth} />
                    <Tooltip />
                    {type === 'line'
                        ? <Line dataKey={valueKey} name={label} stroke={chartTokens.series} />
                        : <Bar dataKey={valueKey} name={label} fill={chartTokens.series} />}
                </Chart>
            </ResponsiveContainer>
        </div>
    );
}
