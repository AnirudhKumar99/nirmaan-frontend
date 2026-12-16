import { useState, useEffect, useCallback } from 'react';
import { affiliatesApi } from '../api/affiliates';

export function useAffiliates(enabled = true) {
  const [affiliates, setAffiliates] = useState([]);
  const [loading, setLoading] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const data = await affiliatesApi.list();
      setAffiliates(data);
    } catch (err) {
      console.error('Failed to load affiliates:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    affiliatesApi
      .list()
      .then((data) => {
        if (!cancelled) setAffiliates(data);
      })
      .catch((err) => console.error('Failed to load affiliates:', err));
    return () => {
      cancelled = true;
    };
  }, [enabled]);

  return { affiliates, loading, refresh };
}
