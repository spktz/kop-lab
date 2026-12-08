import { Identity } from './Identity';

export default {
    title: 'Molecules/Identity',
    component: Identity,
    parameters: { docs: { description: { component: 'Заголовок з необов’язковим зображенням та описом.' } } },
    args: { title: 'Запис', description: 'Інформація про запис' },
};

export const Default = {};
export const TitleOnly = { args: { description: '' } };
export const WithImage = { args: { image: '/favicon.svg', imageAlt: 'Емблема' } };
