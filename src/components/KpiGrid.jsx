import { Layout, MetricCard } from '../ui';

export function KpiGrid({ items }) {
    return (
        <Layout as="section" variant="tiles" aria-label="Ключові показники">
            {items.map(({ id, title, value, change, isPositive }) => (
                <MetricCard key={id} title={title} value={value} note={change}
                    tone={isPositive ? 'success' : 'danger'} />
            ))}
        </Layout>
    );
}
