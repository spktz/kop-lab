import { DEFAULT_FILTERS } from '../constants/filters';

const BASE_URL = 'https://disease.sh/v3/covid-19';

function applyCountryFilters(rawList, filters = {}) {
    const { search, continent, minCases, limit } = { ...DEFAULT_FILTERS, ...filters };
    let result = [...rawList];

    if (search.trim() !== '') {
        const query = search.trim().toLowerCase();
        result = result.filter((item) =>
            item.country.toLowerCase().includes(query)
        );
    }

    if (continent !== 'All') {
        result = result.filter((item) => item.continent === continent);
    }

    if (minCases !== '' && minCases !== null) {
        const min = Number(minCases);
        if (!Number.isNaN(min) && min > 0) {
            result = result.filter((item) => item.cases >= min);
        }
    }

    if (limit !== 'all') {
        const limitNum = Number(limit);
        if (!Number.isNaN(limitNum) && limitNum > 0) {
            result = result
                .sort((a, b) => b.cases - a.cases)
                .slice(0, limitNum);
        }
    }

    return result;
}

function hasActiveFilters(filters = {}) {
    const { search, continent, minCases, limit } = { ...DEFAULT_FILTERS, ...filters };

    return Boolean(
        search.trim() !== '' ||
        continent !== 'All' ||
        (minCases !== '' && minCases !== null && Number(minCases) > 0) ||
        limit !== 'all'
    );
}

function mapStatsToKpiCards(stats) {
    return [
        {
            id: 'cases',
            title: 'Усього випадків',
            value: (stats.cases || 0).toLocaleString(),
            change: `+${(stats.todayCases || 0).toLocaleString()} сьогодні`,
            isPositive: false
        },
        {
            id: 'recovered',
            title: 'Усього одужало',
            value: (stats.recovered || 0).toLocaleString(),
            change: `+${(stats.todayRecovered || 0).toLocaleString()} сьогодні`,
            isPositive: true
        },
        {
            id: 'deaths',
            title: 'Фатальні випадки',
            value: (stats.deaths || 0).toLocaleString(),
            change: `+${(stats.todayDeaths || 0).toLocaleString()} сьогодні`,
            isPositive: false
        },
        {
            id: 'active',
            title: 'Активні випадки',
            value: (stats.active || 0).toLocaleString(),
            change: 'зараз хворіють',
            isPositive: false
        },
        {
            id: 'tests',
            title: 'Проведено тестів',
            value: (stats.tests || 0).toLocaleString(),
            change: 'загалом зроблено',
            isPositive: true
        }
    ];
}

function aggregateCountriesStats(countriesList) {
    return countriesList.reduce(
        (acc, item) => ({
            cases: acc.cases + (item.cases || 0),
            todayCases: acc.todayCases + (item.todayCases || 0),
            recovered: acc.recovered + (item.recovered || 0),
            todayRecovered: acc.todayRecovered + (item.todayRecovered || 0),
            deaths: acc.deaths + (item.deaths || 0),
            todayDeaths: acc.todayDeaths + (item.todayDeaths || 0),
            active: acc.active + (item.active || 0),
            tests: acc.tests + (item.tests || 0)
        }),
        {
            cases: 0,
            todayCases: 0,
            recovered: 0,
            todayRecovered: 0,
            deaths: 0,
            todayDeaths: 0,
            active: 0,
            tests: 0
        }
    );
}

export async function fetchDashboardData(filters = {}, signal) {
    const countriesResponse = await fetch(`${BASE_URL}/countries`, { signal });
    if (!countriesResponse.ok) {
        throw new Error(`Помилка сервера: ${countriesResponse.status}`);
    }

    const rawCountries = await countriesResponse.json();
    const filteredRaw = applyCountryFilters(rawCountries, filters);

    const countries = filteredRaw.map((item) => ({
        id: item.countryInfo._id || item.country,
        country: item.country,
        continent: item.continent || 'Невідомо',
        cases: item.cases,
        recovered: item.recovered,
        deaths: item.deaths,
        active: item.active
    }));

    let kpi;
    if (!hasActiveFilters(filters)) {
        const globalResponse = await fetch(`${BASE_URL}/all`, { signal });
        if (!globalResponse.ok) {
            throw new Error(`Помилка сервера: ${globalResponse.status}`);
        }
        const globalStats = await globalResponse.json();
        kpi = mapStatsToKpiCards(globalStats);
    } else {
        const aggregatedStats = aggregateCountriesStats(filteredRaw);
        kpi = mapStatsToKpiCards(aggregatedStats);
    }

    return { kpi, countries };
}


export async function fetchCountryDetails(id, signal) {
    if (!id) {
        throw new Error('NOT_FOUND');
    }

    const response = await fetch(`${BASE_URL}/countries/${encodeURIComponent(id)}`, { signal });

    if (response.status === 404) {
        throw new Error('NOT_FOUND');
    }

    if (!response.ok) {
        throw new Error(`Помилка сервера: ${response.status}`);
    }

    const item = await response.json();
    return mapCountryDetails(item);
}

function mapCountryDetails(item) {
    return {
        id: item.countryInfo?._id || item.country,
        country: item.country,
        iso2: item.countryInfo?.iso2 || '—',
        iso3: item.countryInfo?.iso3 || '—',
        flag: item.countryInfo?.flag || '',
        continent: item.continent || 'Невідомо',
        population: item.population || 0,
        critical: item.critical || 0,
        tests: item.tests || 0,
        casesPerOneMillion: item.casesPerOneMillion || 0,
        deathsPerOneMillion: item.deathsPerOneMillion || 0,
        testsPerOneMillion: item.testsPerOneMillion || 0,
        updated: item.updated
            ? new Date(item.updated).toLocaleString('uk-UA')
            : 'Невідомо',
        kpiCards: [
            {
                id: 'cases',
                title: 'Усього випадків',
                value: (item.cases || 0).toLocaleString(),
                change: `+${(item.todayCases || 0).toLocaleString()} за добу`,
                isPositive: false
            },
            {
                id: 'recovered',
                title: 'Усього одужало',
                value: (item.recovered || 0).toLocaleString(),
                change: `+${(item.todayRecovered || 0).toLocaleString()} за добу`,
                isPositive: true
            },
            {
                id: 'deaths',
                title: 'Фатальні випадки',
                value: (item.deaths || 0).toLocaleString(),
                change: `+${(item.todayDeaths || 0).toLocaleString()} за добу`,
                isPositive: false
            },
            {
                id: 'active',
                title: 'Активні випадки',
                value: (item.active || 0).toLocaleString(),
                change: `Критичних: ${(item.critical || 0).toLocaleString()}`,
                isPositive: false
            }
        ]
    };
}
