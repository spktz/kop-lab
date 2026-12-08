import { SeriesChart } from './SeriesChart';

export default {
    title: 'Organisms/SeriesChart',
    component: SeriesChart,
    parameters: { docs: { description: { component: 'categoryKey визначає підписи осі X, valueKey — числовий ряд. type перемикає спосіб візуалізації.' } } },
    args: { data: [{ month: 'Січень', total: 12 }, { month: 'Лютий', total: 20 }, { month: 'Березень', total: 15 }], type: 'bar', categoryKey: 'month', valueKey: 'total', label: 'Продажі' },
};

export const Default = {};
export const Line = { args: { type: 'line' } };
