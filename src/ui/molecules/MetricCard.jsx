import { Badge } from '../atoms/Badge';
import { Card } from '../atoms/Card';
import { Text } from '../atoms/Text';

export function MetricCard({ title, value, note, tone = 'neutral' }) {
    return (
        <Card variant="compact">
            <Text variant="muted">{title}</Text>
            <Text variant="display">{value}</Text>
            {note && <Badge tone={tone}>{note}</Badge>}
        </Card>
    );
}
