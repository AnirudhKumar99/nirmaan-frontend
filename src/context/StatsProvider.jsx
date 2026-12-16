import { useState, useCallback, useEffect } from 'react';
import { StatsContext } from './contexts';
import { projectsApi } from '../api/projects';
import { useAuth } from '../hooks/useAuth';

const EMPTY_STATS = { total_receivables: 0, total_payments: 0, net_balance: 0 };

export function StatsProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const [stats, setStats] = useState(EMPTY_STATS);

  const refreshStats = useCallback(async () => {
    try {
      const data = await projectsApi.getStats();
      setStats(data);
    } catch (err) {
      console.error('Failed to load portfolio stats:', err);
    }
  }, []);

  useEffect(() => {
    if (!isAuthenticated) return;
    let cancelled = false;
    projectsApi
      .getStats()
      .then((data) => {
        if (!cancelled) setStats(data);
      })
      .catch((err) => console.error('Failed to load portfolio stats:', err));
    return () => {
      cancelled = true;
    };
  }, [isAuthenticated]);

  const activeStats = isAuthenticated ? stats : EMPTY_STATS;

  return (
    <StatsContext.Provider value={{ stats: activeStats, refreshStats }}>
      {children}
    </StatsContext.Provider>
  );
}
