import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router';
import { ThemeProvider } from './context/ThemeProvider';
import { FiltersProvider } from './context/FiltersProvider';
import { Toggle } from './components/Toggle';
import { DashboardPage } from './pages/DashboardPage';
import { CountryDetailsPage } from './pages/CountryDetailsPage';
import './App.css';

export default function App() {
    return (
        <ThemeProvider>
            <FiltersProvider>
                <BrowserRouter>
                    <div className="dashboard-container">
                        <header className="dashboard-header">
                            <Link to="/" className="header-brand">
                                <h1>Дашборд епідеміологічної статистики</h1>
                            </Link>
                            <Toggle compact />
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
            </FiltersProvider>
        </ThemeProvider>
    );
}