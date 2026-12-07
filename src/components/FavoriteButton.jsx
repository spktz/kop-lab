import { useDashboardStore } from '../store/dashboard';

export function FavoriteButton({ id }) {
    const favorite = useDashboardStore((state) => state.favorites.includes(String(id)));
    const toggleFavorite = useDashboardStore((state) => state.toggleFavorite);
    return <button type="button" className="favorite-btn" aria-pressed={favorite} onClick={() => toggleFavorite(id)}>
        {favorite ? 'В обраному' : 'До обраного'}
    </button>;
}
