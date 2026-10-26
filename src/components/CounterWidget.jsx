import { useState } from 'react';

export function CounterWidget({ title = "Глибина прогнозу аналізу" }) {
    const [days, setDays] = useState(7);

    const handleIncrement = () => {
        setDays(prevDays => prevDays + 1);
    };

    const handleDecrement = () => {
        setDays(prevDays => (prevDays > 1 ? prevDays - 1 : 1));
    };

    const handleReset = () => {
        setDays(7);
    };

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