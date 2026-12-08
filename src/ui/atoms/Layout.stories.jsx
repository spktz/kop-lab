import { Layout } from './Layout';
import { Card } from './Card';
export default {
    title: 'Atoms/Layout',
    component: Layout,
    parameters: { docs: { description: { component: 'Розташовує дочірні елементи у стос, рядок або адаптивну сітку.' } } },
    args: { children: [<Card key="a">Перший</Card>, <Card key="b">Другий</Card>] },
};

export const Default = {};
export const Row = { args: { variant: 'row' } };
export const Between = { args: { variant: 'between' } };
export const Tiles = { args: { variant: 'tiles' } };
export const Widgets = { args: { variant: 'widgets' } };
export const Page = { args: { variant: 'page' } };
