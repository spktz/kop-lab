import { Card } from './Card';

export default {
    title: 'Atoms/Card',
    component: Card,
    parameters: { docs: { description: { component: 'Контейнер для довільного вмісту. as задає HTML-елемент, variant — оформлення.' } } },
    args: { children: 'Приклад вмісту картки' },
};

export const Default = {};
export const Compact = { args: { variant: 'compact' } };
export const Banner = { args: { variant: 'banner', as: 'header' } };
