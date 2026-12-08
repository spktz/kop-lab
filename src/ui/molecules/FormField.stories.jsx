import { FormField } from './FormField';
import { Input } from '../atoms/Input';
export default {
    title: 'Molecules/FormField',
    component: FormField,
    parameters: { docs: { description: { component: 'Поєднує label та вкладене поле. Передайте однакові htmlFor і id.' } } },
    args: { label: 'Назва', htmlFor: 'story-name' },
    render: args => <FormField {...args}><Input id={args.htmlFor} /></FormField>,
};

export const Default = {};
export const Inline = { args: { inline: true, htmlFor: 'inline-name' } };
