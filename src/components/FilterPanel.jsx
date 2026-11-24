import { useForm, Controller } from 'react-hook-form';
import {DEFAULT_FILTERS, CONTINENT_OPTIONS, LIMIT_OPTIONS} from '../constants/filters';

export function FilterPanel({ onFilterChange }) {
    const { control, getValues, reset } = useForm({
        defaultValues: DEFAULT_FILTERS
    });

    const handleFieldChange = (fieldName, fieldOnChange, event) => {
        fieldOnChange(event);
        const updatedFilters = {
            ...DEFAULT_FILTERS,
            ...getValues(),
            [fieldName]: event.target.value
        };
        onFilterChange(updatedFilters);
    };

    const handleReset = () => {
        reset(DEFAULT_FILTERS);
        onFilterChange(DEFAULT_FILTERS);
    };

    return (
        <section className="widget-card full-width filter-panel">
            <div className="filter-panel-header">
                <h3>Фільтри та пошук</h3>
                <button
                    type="button"
                    onClick={handleReset}
                    className="reset-btn filter-reset-btn"
                >
                    Скинути фільтри
                </button>
            </div>

            <form className="filter-form" onSubmit={(e) => e.preventDefault()}>
                <div className="filter-field">
                    <label htmlFor="filter-search">Пошук за країною</label>
                    <Controller
                        name="search"
                        control={control}
                        render={({ field }) => (
                            <input
                                id="filter-search"
                                type="text"
                                placeholder="Наприклад: Ukraine..."
                                value={field.value}
                                onChange={(e) => handleFieldChange('search', field.onChange, e)}
                                className="filter-input"
                            />
                        )}
                    />
                </div>

                <div className="filter-field">
                    <label htmlFor="filter-continent">Континент</label>
                    <Controller
                        name="continent"
                        control={control}
                        render={({ field }) => (
                            <select
                                id="filter-continent"
                                value={field.value}
                                onChange={(e) => handleFieldChange('continent', field.onChange, e)}
                                className="filter-select"
                            >
                                {CONTINENT_OPTIONS.map((option) => (
                                    <option key={option.value} value={option.value}>
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                        )}
                    />
                </div>

                <div className="filter-field">
                    <label htmlFor="filter-min-cases">Мін. кількість випадків</label>
                    <Controller
                        name="minCases"
                        control={control}
                        render={({ field }) => (
                            <input
                                id="filter-min-cases"
                                type="number"
                                min="0"
                                step="1000"
                                placeholder="Наприклад: 10000"
                                value={field.value}
                                onChange={(e) => handleFieldChange('minCases', field.onChange, e)}
                                className="filter-input"
                            />
                        )}
                    />
                </div>

                <div className="filter-field">
                    <label htmlFor="filter-limit">Ліміт записів</label>
                    <Controller
                        name="limit"
                        control={control}
                        render={({ field }) => (
                            <select
                                id="filter-limit"
                                value={field.value}
                                onChange={(e) => handleFieldChange('limit', field.onChange, e)}
                                className="filter-select"
                            >
                                {LIMIT_OPTIONS.map((option) => (
                                    <option key={option.value} value={option.value}>
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                        )}
                    />
                </div>
            </form>
        </section>
    );
}