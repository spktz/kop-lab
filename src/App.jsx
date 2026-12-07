import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router';
import { useEffect } from 'react';
import { useDashboardStore } from './store/dashboard';
import { DashboardPage } from './pages/DashboardPage';
import { CountryDetailsPage } from './pages/CountryDetailsPage';
import './App.css';

export default function App() {
    const theme = useDashboardStore((state) => state.theme);
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('dashboard-theme', theme);
    }, [theme]);
    return (
        <BrowserRouter>
            <div className="dashboard-container">
                <header className="dashboard-header">
                    <Link to="/" className="header-brand">
                        <h1>Дашборд епідеміологічної статистики</h1>
                    </Link>
                </header>

                <main>
                    <Routes>
                        <Route path="/" element={<DashboardPage />} />
                        <Route path="/country/:id" element={<CountryDetailsPage />} />
                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </main>
            </div>
        </BrowserRouter>
    );
}
