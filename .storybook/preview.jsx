import '../src/ui/ui.css';

export default {
    tags: ['autodocs'],
    globalTypes: {
        theme: {
            description: 'Тема компонентів',
            toolbar: {
                title: 'Тема', icon: 'paintbrush',
                items: [{ value: 'light', title: 'Світла' }, { value: 'dark', title: 'Темна' }],
            },
        },
    },
    initialGlobals: { theme: 'light' },
    decorators: [
        (Story, context) => (
            <div data-theme={context.globals.theme} className="ui-preview"><Story /></div>
        ),
    ],
    parameters: { layout: 'fullscreen' },
};
