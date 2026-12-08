import { Card } from '../atoms/Card';
import { Layout } from '../atoms/Layout';
import { Text } from '../atoms/Text';

export function StatusCard({ kind = 'empty', title, children }) {
    return (
        <Card role={kind === 'error' ? 'alert' : 'status'}>
            <Layout variant="row">
                {kind === 'loading' && <span className="ui-spinner" aria-hidden="true" />}
                <Text as="h2" variant="title">{title}</Text>
            </Layout>
            {children}
        </Card>
    );
}
