import { useDashboardStore } from '../store/dashboard';
import { Badge, Button, Card, Text } from '../ui';

export function Toggle({ compact = false }) {
    const isDark = useDashboardStore(state => state.theme === 'dark');
    const toggleTheme = useDashboardStore(state => state.toggleTheme);
    if (compact) {
        return (
            <Button variant="secondary" size="small" onClick={toggleTheme} aria-label="Перемкнути тему">
                {isDark ? 'Світла тема' : 'Темна тема'}
            </Button>
        );
    }
    return (
        <Card>
            <Text as="h2" variant="title">Тема оформлення</Text>
            <Badge>{isDark ? 'Темна тема (Dark Mode)' : 'Світла тема (Light Mode)'}</Badge>
            <Text variant="muted">{isDark ? 'Увімкнено темну палітру' : 'Увімкнено базову світлу'}</Text>
            <Button onClick={toggleTheme}>{isDark ? 'Перемкнути на світлу' : 'Перемкнути на темну'}</Button>
        </Card>
    );
}
