import { useState, useCallback } from 'react';
import { apiClient } from '../../shared/api/client';
import type { TablesData } from '../../shared/types';

export const useTablesLoad = () => {
  const [data, setData] = useState<TablesData | null>(null);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const result = await apiClient.tables.load();
      setData(result);
    } catch (err) {
      console.error('Tables недоступны', err);
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, loading, load };
};
