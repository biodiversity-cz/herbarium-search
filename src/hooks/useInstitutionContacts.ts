import { useState, useEffect } from 'react';
import { getInstitutionContacts } from '@services/api';
import { ContactPerson } from '@types';

interface UseInstitutionContactsReturn {
  contacts: ContactPerson[];
  loading: boolean;
  error: string | null;
}

/**
 * Hook to fetch contact persons for a specific institution.
 * @param institutionId - The ID of the institution
 */
export const useInstitutionContacts = (institutionId: number): UseInstitutionContactsReturn => {
  const [contacts, setContacts] = useState<ContactPerson[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const fetchContacts = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getInstitutionContacts(institutionId);
        if (!cancelled) {
          setContacts(data);
        }
      } catch (err) {
        if (!cancelled) {
          console.error('Failed to fetch contacts:', err);
          setError('Failed to load contacts');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchContacts();

    return () => {
      cancelled = true;
    };
  }, [institutionId]);

  return {
    contacts,
    loading,
    error,
  };
};
