import { useState } from 'react';
import { Button, Card, Layout, Text } from '../ui';

export function Counter({ initialDays = 7, title = 'Глибина прогнозу аналізу' }) {
    const [days, setDays] = useState(initialDays);
    return (
        <Card>
            <Text as="h2" variant="title">{title}</Text>
            <Text variant="display">{days} дн.</Text>
            <Layout variant="row">
                <Button onClick={() => setDays(n => Math.max(1, n - 1))}>− 1 день</Button>
                <Button onClick={() => setDays(n => n + 1)}>+ 1 день</Button>
                <Button variant="secondary" onClick={() => setDays(initialDays)}>Скинути</Button>
            </Layout>
        </Card>
    );
}
