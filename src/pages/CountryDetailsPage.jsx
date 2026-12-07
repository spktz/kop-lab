import { useParams, Link } from 'react-router';
import { useFetch } from '../hooks/useFetch';
import { fetchCountryDetails } from '../services/api';
import { KpiCard } from '../components/KpiCard';
import { FavoriteButton } from '../components/FavoriteButton';
import { Toggle } from '../components/Toggle';

export function CountryDetailsPage() {
    const { id } = useParams();
    const { data: country, loading, error } = useFetch(fetchCountryDetails, id);

    return (
        <div className="details-page">
            <div className="details-nav">
                <Link to="/" className="back-link">
                    ← Назад до дашборду
                </Link>
                <Toggle compact />
            </div>

            {loading && (
                <div className="status-card loading-state">
                    Завантаження детальної статистики по країні...
                </div>
            )}

            {!loading && error === 'NOT_FOUND' && (
                <div className="status-card empty-state">
                    <h2>Країну не знайдено</h2>
                    <p>
                        За ідентифікатором <strong>«{id}»</strong> записів у базі даних не існує.
                    </p>
                    <Link to="/" className="back-link-btn">
                        Повернутися на головну сторінку
                    </Link>
                </div>
            )}

            {!loading && error && error !== 'NOT_FOUND' && (
                <div className="status-card error-state">
                    <strong>Помилка завантаження деталей:</strong> {error}
                </div>
            )}

            {!loading && !error && country && (
                <>
                    <section className="widget-card details-hero">
                        <div className="details-hero-main">
                            {country.flag && (
                                <img
                                    src={country.flag}
                                    alt={`Прапор ${country.country}`}
                                    className="country-flag"
                                />
                            )}
                            <div>
                                <h2 className="details-country-title">{country.country}</h2>
                                <p className="details-meta">
                                    Континент: <strong>{country.continent}</strong> · Код ISO:{' '}
                                    <strong>{country.iso2} / {country.iso3}</strong>
                                </p>
                            </div>
                        </div>
                        <div className="details-actions">
                            <FavoriteButton id={country.id} />
                            <span className="details-updated">Оновлено: {country.updated}</span>
                        </div>
                    </section>

                    <section className="kpi-grid">
                        {country.kpiCards.map((kpi) => (
                            <KpiCard
                                key={kpi.id}
                                title={kpi.title}
                                value={kpi.value}
                                change={kpi.change}
                                isPositive={kpi.isPositive}
                            />
                        ))}
                    </section>

                    <section className="widget-card full-width">
                        <h3>Розширені демографічні та медичні показники</h3>
                        <div className="extended-metrics-grid">
                            <div className="metric-item">
                                <span className="metric-label">Населення країни</span>
                                <span className="metric-value">
                                    {country.population.toLocaleString()} осіб
                                </span>
                            </div>

                            <div className="metric-item">
                                <span className="metric-label">Усього проведено тестів</span>
                                <span className="metric-value">
                                    {country.tests.toLocaleString()}
                                </span>
                            </div>

                            <div className="metric-item">
                                <span className="metric-label">Критичний стан</span>
                                <span className="metric-value">
                                    {country.critical.toLocaleString()}
                                </span>
                            </div>

                            <div className="metric-item">
                                <span className="metric-label">Випадків на 1 млн населення</span>
                                <span className="metric-value">
                                    {country.casesPerOneMillion.toLocaleString()}
                                </span>
                            </div>

                            <div className="metric-item">
                                <span className="metric-label">Смертей на 1 млн населення</span>
                                <span className="metric-value">
                                    {country.deathsPerOneMillion.toLocaleString()}
                                </span>
                            </div>

                            <div className="metric-item">
                                <span className="metric-label">Тестів на 1 млн населення</span>
                                <span className="metric-value">
                                    {country.testsPerOneMillion.toLocaleString()}
                                </span>
                            </div>
                        </div>
                    </section>
                </>
            )}
        </div>
    );
}
