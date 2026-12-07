import { useState, useEffect } from 'react';

export function useFetch(fetchFn, params) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const controller = new AbortController();

        async function executeFetch() {
            try {
                setLoading(true);
                setError(null);

                const result = await fetchFn(params, controller.signal);

                if (!controller.signal.aborted) {
                    setData(result);
                }
            } catch (err) {
                if (!controller.signal.aborted) {
                    setError(err.message || 'Помилка завантаження даних');
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        executeFetch();

        return () => {
            controller.abort();
        };
    }, [fetchFn, params]);

    return { data, loading, error };
}
