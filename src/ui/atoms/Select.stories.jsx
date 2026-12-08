import { Select } from './Select';

export default {
    title: 'Atoms/Select',
    component: Select,
    parameters: { docs: { description: { component: 'Список приймає options у форматі { value, label }, поточне value та обробник onChange.' } } },
    args: { 'aria-label': 'Період', options: [{ value: 'week', label: 'Тиждень' }, { value: 'month', label: 'Місяць' }] },
};

export const Default = {};
export const Month = { args: { defaultValue: 'month' } };
export const Disabled = { args: { disabled: true } };
