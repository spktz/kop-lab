import { Button } from './Button';

export default {
    title: 'Atoms/Button',
    component: Button,
    parameters: { docs: { description: { component: 'Кнопка або посилання. Приймає onClick і стандартні атрибути вибраного елемента.' } } },
    args: { children: 'Застосувати', variant: 'primary', size: 'normal' },
};

export const Default = {};
export const Secondary = { args: { variant: 'secondary' } };
export const Small = { args: { size: 'small' } };
export const Disabled = { args: { disabled: true } };
export const Link = { args: { as: 'a', href: '#example', variant: 'link' } };
