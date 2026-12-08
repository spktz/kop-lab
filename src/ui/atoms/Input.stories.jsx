import { Input } from './Input';

export default {
    title: 'Atoms/Input',
    component: Input,
    parameters: { docs: { description: { component: 'Поле передає value, onChange, ref та атрибути нативному input. Для підпису використайте FormField.' } } },
    args: { 'aria-label': 'Назва', placeholder: 'Введіть назву' },
};

export const Default = {};
export const Number = { args: { type: 'number', defaultValue: 10, min: 0 } };
export const Disabled = { args: { disabled: true } };
