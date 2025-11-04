import { useState, useCallback } from 'react';
import { apiClient } from '../../shared/api/client';
import type { DashboardData } from '../../shared/types';

export const useDashboardLoad = () => {
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const result = await apiClient.dashboard.load();
      setData(result);
      setError(null);
    } catch (err) {
      setError('Не удалось загрузить данные дашборда');
      console.error('Dashboard недоступен', err);
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, error, loading, load };
};
