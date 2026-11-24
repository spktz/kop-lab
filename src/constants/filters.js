export const DEFAULT_FILTERS = {
    search: '',
    continent: 'All',
    minCases: '',
    limit: 'all'
};

export const CONTINENT_OPTIONS = [
    { value: 'All', label: 'Усі континенти' },
    { value: 'Europe', label: 'Європа (Europe)' },
    { value: 'Asia', label: 'Азія (Asia)' },
    { value: 'North America', label: 'Північна Америка (North America)' },
    { value: 'South America', label: 'Південна Америка (South America)' },
    { value: 'Africa', label: 'Африка (Africa)' },
    { value: 'Australia-Oceania', label: 'Австралія та Океанія (Australia-Oceania)' }
];

export const LIMIT_OPTIONS = [
    { value: 'all', label: 'Усі країни' },
    { value: '10', label: 'Топ-10 за випадками' },
    { value: '25', label: 'Топ-25 за випадками' },
    { value: '50', label: 'Топ-50 за випадками' }
];

export const SEARCH_DEBOUNCE_MS = 400;