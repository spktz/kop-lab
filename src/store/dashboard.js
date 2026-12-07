import { create } from 'zustand';
import { DEFAULT_FILTERS } from '../constants/filters';

export const useDashboardStore = create((set) => ({
    filters: DEFAULT_FILTERS,
    favorites: [],
    theme: localStorage.getItem('dashboard-theme') === 'dark' ? 'dark' : 'light',
    chartType: 'bar',
    applyFilters: (filters) => set((state) => {
        const unchanged = Object.keys(DEFAULT_FILTERS).every((key) => filters[key] === state.filters[key]);
        return unchanged ? state : { filters: { ...filters } };
    }),
    toggleFavorite: (id) => set((state) => {
        const key = String(id);
        return { favorites: state.favorites.includes(key)
            ? state.favorites.filter((favorite) => favorite !== key)
            : [...state.favorites, key] };
    }),
    toggleTheme: () => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
    setChartType: (chartType) => set({ chartType }),
}));
