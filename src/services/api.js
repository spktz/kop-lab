const BASE_URL = 'https://disease.sh/v3/covid-19';

export async function fetchGlobalKpiData() {
    const response = await fetch(`${BASE_URL}/all`);

    if (!response.ok) {
        throw new Error(`Помилка сервера: ${response.status}`);
    }

    const data = await response.json();

    return [
        {
            id: 'cases',
            title: 'Усього випадків',
            value: data.cases.toLocaleString(),
            change: `+${data.todayCases.toLocaleString()} сьогодні`,
            isPositive: false
        },
        {
            id: 'recovered',
            title: 'Усього одужало',
            value: data.recovered.toLocaleString(),
            change: `+${data.todayRecovered.toLocaleString()} сьогодні`,
            isPositive: true
        },
        {
            id: 'deaths',
            title: 'Фатальні випадки',
            value: data.deaths.toLocaleString(),
            change: `+${data.todayDeaths.toLocaleString()} сьогодні`,
            isPositive: false
        },
        {
            id: 'active',
            title: 'Активні випадки',
            value: data.active.toLocaleString(),
            change: 'зараз хворіють',
            isPositive: false
        },
        {
            id: 'tests',
            title: 'Проведено тестів',
            value: data.tests.toLocaleString(),
            change: 'загалом зроблено',
            isPositive: true
        }
    ];
}

export async function fetchCountriesData() {
    const response = await fetch(`${BASE_URL}/countries`);

    if (!response.ok) {
        throw new Error(`Помилка сервера: ${response.status}`);
    }

    const data = await response.json();

    return data.map((item) => ({
        id: item.countryInfo._id || item.country,
        country: item.country,
        continent: item.continent || 'Невідомо',
        cases: item.cases,
        recovered: item.recovered,
        deaths: item.deaths,
        active: item.active
    }));
}