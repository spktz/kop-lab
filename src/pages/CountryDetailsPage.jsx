import { Link, useParams } from 'react-router';
import { useFetch } from '../hooks/useFetch';
import { fetchCountryDetails } from '../services/api';
import { KpiGrid } from '../components/KpiGrid';
import { FavoriteButton } from '../components/FavoriteButton';
import { Toggle } from '../components/Toggle';
import { Button, Card, Identity, Layout, StatusCard, Text } from '../ui';

const indicators = [
    ['population', 'Населення країни', ' осіб'],
    ['tests', 'Усього проведено тестів'],
    ['critical', 'Критичний стан'],
    ['casesPerOneMillion', 'Випадків на 1 млн населення'],
    ['deathsPerOneMillion', 'Смертей на 1 млн населення'],
    ['testsPerOneMillion', 'Тестів на 1 млн населення'],
];

function CountrySummary({ country }) {
    return (
        <Card>
            <Layout variant="between">
                <Identity title={country.country} image={country.flag} imageAlt={`Прапор ${country.country}`}
                    description={`Континент: ${country.continent} · Код ISO: ${country.iso2} / ${country.iso3}`} />
                <Layout variant="row">
                    <FavoriteButton id={country.id} />
                    <Text variant="muted">Оновлено: {country.updated}</Text>
                </Layout>
            </Layout>
        </Card>
    );
}

function CountryDetails({ id }) {
    const { data: country, loading, error } = useFetch(fetchCountryDetails, id);
    if (loading) return <StatusCard kind="loading" title="Завантаження детальної статистики по країні..." />;
    if (error === 'NOT_FOUND') {
        return (
            <StatusCard title="Країну не знайдено">
                <Text>За ідентифікатором «{id}» записів у базі даних не існує.</Text>
                <Button as={Link} to="/">Повернутися на головну сторінку</Button>
            </StatusCard>
        );
    }
    if (error) return <StatusCard kind="error" title="Помилка завантаження деталей"><Text>{error}</Text></StatusCard>;
    if (!country) return null;
    return (
        <>
            <CountrySummary country={country} />
            <KpiGrid items={country.kpiCards} />
            <Card>
                <Text as="h2" variant="title">Розширені демографічні та медичні показники</Text>
                <Layout variant="tiles">
                    {indicators.map(([key, label, unit = '']) => (
                        <Layout key={key}>
                            <Text variant="muted">{label}</Text>
                            <Text as="strong">{country[key].toLocaleString()}{unit}</Text>
                        </Layout>
                    ))}
                </Layout>
            </Card>
        </>
    );
}

export function CountryDetailsPage() {
    const { id } = useParams();
    return (
        <Layout>
            <Layout as="nav" variant="between">
                <Button as={Link} variant="link" to="/">← Назад до дашборду</Button>
                <Toggle compact />
            </Layout>
            <CountryDetails id={id} />
        </Layout>
    );
}
