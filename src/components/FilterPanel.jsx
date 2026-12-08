import { useEffect } from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { useDashboardStore } from '../store/dashboard';
import { CONTINENT_OPTIONS, DEFAULT_FILTERS, LIMIT_OPTIONS, SEARCH_DEBOUNCE_MS } from '../constants/filters';
import { useDebounce } from '../hooks/useDebounce';
import { Button, Card, FormField, Input, Layout, Select, Text } from '../ui';

const fields = [
    { name: 'search', id: 'filter-search', label: 'Пошук за країною', placeholder: 'Наприклад: Ukraine...' },
    { name: 'continent', id: 'filter-continent', label: 'Континент', options: CONTINENT_OPTIONS },
    { name: 'minCases', id: 'filter-min-cases', label: 'Мін. кількість випадків',
        type: 'number', min: 0, step: 1000, placeholder: 'Наприклад: 10000' },
    { name: 'limit', id: 'filter-limit', label: 'Ліміт записів', options: LIMIT_OPTIONS },
];

export function FilterPanel() {
    const filters = useDashboardStore(state => state.filters);
    const applyFilters = useDashboardStore(state => state.applyFilters);
    const { control, reset } = useForm({ defaultValues: filters });
    const draft = useWatch({ control });
    const selection = useDebounce(draft, SEARCH_DEBOUNCE_MS);

    useEffect(() => {
        applyFilters(selection);
    }, [applyFilters, selection]);

    function handleReset() {
        reset(DEFAULT_FILTERS);
        applyFilters(DEFAULT_FILTERS);
    }

    return (
        <Card>
            <Layout variant="between">
                <Text as="h2" variant="title">Фільтри та пошук</Text>
                <Button variant="secondary" onClick={handleReset}>Скинути фільтри</Button>
            </Layout>
            <Layout as="form" variant="tiles" onSubmit={event => event.preventDefault()}>
                {fields.map(({ name, id, label, options, ...inputProps }) => (
                    <FormField key={name} label={label} htmlFor={id}>
                        <Controller name={name} control={control} render={({ field }) => options
                            ? <Select id={id} options={options} {...field} />
                            : <Input id={id} {...inputProps} {...field} />} />
                    </FormField>
                ))}
            </Layout>
        </Card>
    );
}
