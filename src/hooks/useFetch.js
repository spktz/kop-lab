import { useState, useEffect } from 'react';

export function useFetch(fetchFn, params) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let isCancelled = false;
        const controller = new AbortController();

        async function executeFetch() {
            try {
                setLoading(true);
                setError(null);

                const result = await fetchFn(params, controller.signal);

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
            controller.abort();
        };
    }, [fetchFn, params]);

    return { data, loading, error };
}
