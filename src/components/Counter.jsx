import { useState } from 'react';

export function Counter({ initialDays = 7, title = "Глибина прогнозу аналізу" }) {
    const [days, setDays] = useState(initialDays);

    const handleIncrement = () => setDays(prev => prev + 1);
    const handleDecrement = () => setDays(prev => (prev > 1 ? prev - 1 : 1));
    const handleReset = () => setDays(initialDays);

    return (
        <div className="widget-card">
            <h3>{title}</h3>
            <div className="counter-display">{days} дн.</div>
            <div className="button-group">
                <button onClick={handleDecrement}>− 1 день</button>
                <button onClick={handleIncrement}>+ 1 день</button>
                <button onClick={handleReset} className="reset-btn">Скинути</button>
            </div>
        </div>
    );
}