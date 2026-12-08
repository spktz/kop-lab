import { useDashboardStore } from '../store/dashboard';
import { Button } from '../ui';

export function FavoriteButton({ id }) {
    const favorite = useDashboardStore(state => state.favorites.includes(String(id)));
    const toggleFavorite = useDashboardStore(state => state.toggleFavorite);
    return (
        <Button variant={favorite ? 'primary' : 'secondary'} size="small"
            aria-pressed={favorite} onClick={() => toggleFavorite(id)}>
            {favorite ? 'В обраному' : 'До обраного'}
        </Button>
    );
}
