import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router';
import { useEffect } from 'react';
import { useDashboardStore } from './store/dashboard';
import { DashboardPage } from './pages/DashboardPage';
import { CountryDetailsPage } from './pages/CountryDetailsPage';
import { Button, Card, Layout, Text } from './ui';

export default function App() {
    const theme = useDashboardStore(state => state.theme);
    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        localStorage.setItem('dashboard-theme', theme);
    }, [theme]);

    return (
        <BrowserRouter>
            <Layout variant="page">
                <Card as="header" variant="banner">
                    <Text as="h1" variant="display">
                        <Button as={Link} variant="link" to="/">Дашборд епідеміологічної статистики</Button>
                    </Text>
                </Card>
                <Layout as="main">
                    <Routes>
                        <Route path="/" element={<DashboardPage />} />
                        <Route path="/country/:id" element={<CountryDetailsPage />} />
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </Layout>
            </Layout>
        </BrowserRouter>
    );
}
