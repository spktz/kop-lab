import { useEffect } from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { useDashboardStore } from '../store/dashboard';
import { CONTINENT_OPTIONS, DEFAULT_FILTERS, LIMIT_OPTIONS, SEARCH_DEBOUNCE_MS } from '../constants/filters';
import { useDebounce } from '../hooks/useDebounce';

export function FilterPanel() {
    const filters = useDashboardStore((state) => state.filters);
    const applyFilters = useDashboardStore((state) => state.applyFilters);
    const { control, reset } = useForm({ defaultValues: filters });
    const draft = useWatch({ control });
    const selection = useDebounce(draft, SEARCH_DEBOUNCE_MS);

    useEffect(() => {
        applyFilters(selection);
    }, [applyFilters, selection]);

    function handleReset() {
        reset(DEFAULT_FILTERS);
        applyFilters(DEFAULT_FILTERS);
    }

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
                                {...field}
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
                                {...field}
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
                                {...field}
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
                                {...field}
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
