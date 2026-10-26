import { useState } from 'react';

export function ToggleWidget() {
    const [isTodayOnly, setIsTodayOnly] = useState(false);

    const handleToggle = () => {
        setIsTodayOnly(prevState => !prevState);
    };

    return (
        <div className="widget-card">
            <h3>Період статистики</h3>

            <div className={`period-badge ${isTodayOnly ? 'today' : 'all-time'}`}>
                {isTodayOnly ? 'Оперативні дані (за 24г)' : 'Сумарні дані (за весь час)'}
            </div>

            <p className="widget-description">
                {isTodayOnly
                    ? 'Показано нові випадки та одужання за останню добу.'
                    : 'Показано повну статистику від початку спостережень.'}
            </p>

            <button className="toggle-btn" onClick={handleToggle}>
                {isTodayOnly ? 'Показати "За весь час"' : 'Показати "За сьогодні"'}
            </button>
        </div>
    );
}