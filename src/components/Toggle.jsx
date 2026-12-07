import { useDashboardStore } from '../store/dashboard';

export function Toggle({ compact = false }) {
    const theme = useDashboardStore((state) => state.theme);
    const toggleTheme = useDashboardStore((state) => state.toggleTheme);
    const isDark = theme === 'dark';

    if (compact) {
        return (
            <button
                type="button"
                className="theme-toggle-btn"
                onClick={toggleTheme}
                aria-label="Перемкнути тему"
            >
                {isDark ? 'Світла тема' : 'Темна тема'}
            </button>
        );
    }

    return (
        <div className="widget-card">
            <h3>Тема оформлення</h3>

            <div className={`period-badge ${isDark ? 'today' : 'all-time'}`}>
                {isDark ? 'Темна тема (Dark Mode)' : 'Світла тема (Light Mode)'}
            </div>

            <p className="widget-description">
                {isDark
                    ? 'Увімкнено темну палітру'
                    : 'Увімкнено базову світлу'}
            </p>

            <button type="button" className="toggle-btn" onClick={toggleTheme}>
                {isDark ? 'Перемкнути на світлу' : 'Перемкнути на темну'}
            </button>
        </div>
    );
}