import { useState, useEffect } from 'react';
import { getGeneralStatistics } from '@services/api';

interface UseHerbariaCountReturn {
  count: number;
  loading: boolean;
  error: string | null;
}

/**
 * Hook to fetch the count of contributing herbaria using the public statistics API.
 * Returns the number of institutions from the general statistics endpoint.
 */
export const useHerbariaCount = (): UseHerbariaCountReturn => {
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const fetchCount = async () => {
      try {
        setLoading(true);
        setError(null);
        const statistics = await getGeneralStatistics();
        if (!cancelled) {
          setCount(statistics.institutions);
        }
      } catch (err) {
        if (!cancelled) {
          console.error('Failed to fetch herbaria count:', err);
          setError('Failed to load count');
          // Fall back to a reasonable default if API fails
          setCount(3);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchCount();

    return () => {
      cancelled = true;
    };
  }, []);

  return {
    count,
    loading,
    error,
  };
};