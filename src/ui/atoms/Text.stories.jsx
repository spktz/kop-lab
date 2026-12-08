import { Text } from './Text';

export default {
    title: 'Atoms/Text',
    component: Text,
    parameters: { docs: { description: { component: 'as задає семантику тексту, variant — його візуальну роль.' } } },
    args: { children: 'Підсумок за період' },
};

export const Default = {};
export const Heading = { args: { as: 'h2', variant: 'title' } };
export const Display = { args: { variant: 'display' } };
export const Muted = { args: { variant: 'muted' } };
