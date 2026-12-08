import { Badge } from './Badge';

export default {
    title: 'Atoms/Badge',
    component: Badge,
    parameters: { docs: { description: { component: 'Коротка позначка. tone визначає семантичний колір.' } } },
    args: { children: 'Чернетка', tone: 'neutral' },
};

export const Default = {};
export const Success = { args: { children: 'Готово', tone: 'success' } };
export const Danger = { args: { children: 'Помилка', tone: 'danger' } };
