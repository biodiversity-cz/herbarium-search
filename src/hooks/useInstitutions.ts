import { useState, useEffect } from 'react';
import { getInstitutions } from '@services/api';
import { Institution } from '@types';

interface UseInstitutionsReturn {
  institutions: Institution[];
  loading: boolean;
  error: string | null;
}

/**
 * Hook to fetch all institutions from the public API.
 */
export const useInstitutions = (): UseInstitutionsReturn => {
  const [institutions, setInstitutions] = useState<Institution[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const fetchInstitutions = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getInstitutions();
        if (!cancelled) {
          setInstitutions(data);
        }
      } catch (err) {
        if (!cancelled) {
          console.error('Failed to fetch institutions:', err);
          setError('Failed to load institutions');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchInstitutions();

    return () => {
      cancelled = true;
    };
  }, []);

  return {
    institutions,
    loading,
    error,
  };
};
