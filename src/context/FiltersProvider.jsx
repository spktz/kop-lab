import { useForm } from 'react-hook-form';
import { DEFAULT_FILTERS } from '../constants/filters';
import { FiltersContext } from './FiltersContext';

export function FiltersProvider({ children }) {
    const { control, reset } = useForm({ defaultValues: DEFAULT_FILTERS });

    return (
        <FiltersContext.Provider value={{ control, reset }}>
            {children}
        </FiltersContext.Provider>
    );
}
