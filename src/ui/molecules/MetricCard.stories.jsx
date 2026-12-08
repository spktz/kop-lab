import { MetricCard } from './MetricCard';

export default {
    title: 'Molecules/MetricCard',
    component: MetricCard,
    parameters: { docs: { description: { component: 'Картка з підписом і значенням. note та tone додають позначку стану.' } } },
    args: { title: 'Завершено', value: '42' },
};

export const Default = {};
export const Positive = { args: { note: '+5 за день', tone: 'success' } };
export const Negative = { args: { note: '−2 за день', tone: 'danger' } };
