import { Link, useNavigate } from 'react-router';
import { Button, Card, DataTable, Layout, Text } from '../ui';
import { FavoriteButton } from './FavoriteButton';

const countryPath = id => `/country/${encodeURIComponent(id)}`;

const numericColumns = [
    ['cases', 'Захворіло'], ['recovered', 'Одужало'],
    ['deaths', 'Померло'], ['active', 'Активні'],
].map(([key, label]) => ({
    key, label, sortable: true, render: row => (row[key] ?? 0).toLocaleString(),
}));

const columns = [
    { key: 'favorite', label: 'Обране', render: row => <FavoriteButton id={row.id} /> },
    {
        key: 'country', label: 'Країна', sortable: true,
        render: row => <Button as={Link} variant="link" to={countryPath(row.id)}>{row.country}</Button>,
    },
    { key: 'continent', label: 'Континент', sortable: true },
    ...numericColumns,
];

export function CountryTable({ countries }) {
    const navigate = useNavigate();
    return (
        <Card>
            <Layout variant="between">
                <Text as="h2" variant="title">Статистика по країнах ({countries.length})</Text>
                <Text variant="muted">Натисніть на рядок для перегляду деталей</Text>
            </Layout>
            <DataTable label="Статистика по країнах" columns={columns} rows={countries}
                initialSortKey="cases" onRowClick={row => navigate(countryPath(row.id))} />
        </Card>
    );
}
