import { StatusCard } from './StatusCard';

export default {
    title: 'Molecules/StatusCard',
    component: StatusCard,
    parameters: { docs: { description: { component: 'Повідомлення для порожньої вибірки, завантаження або помилки. children містить пояснення чи дію.' } } },
    args: { title: 'Записів не знайдено' },
};

export const Default = {};
export const Loading = { args: { kind: 'loading', title: 'Завантаження…' } };
export const Error = { args: { kind: 'error', title: 'Помилка', children: 'Спробуйте пізніше.' } };
