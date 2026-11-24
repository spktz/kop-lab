import { useState, useEffect } from 'react';

export function useFetch(fetchFn, params) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let isCancelled = false;

        async function executeFetch() {
            try {
                setLoading(true);
                setError(null);

                const result = await fetchFn(params);

                if (!isCancelled) {
                    setData(result);
                }
            } catch (err) {
                if (!isCancelled) {
                    setError(err.message || 'Помилка завантаження даних');
                }
            } finally {
                if (!isCancelled) {
                    setLoading(false);
                }
            }
        }

        executeFetch();

        return () => {
            isCancelled = true;
        };
    }, [fetchFn, params]);

    return { data, loading, error };
}