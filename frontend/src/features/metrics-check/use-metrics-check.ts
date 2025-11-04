import { useState, useCallback } from 'react';
import { apiClient } from '../../shared/api/client';
import type { MetricsStatus } from '../../shared/types';

export const useMetricsCheck = () => {
  const [status, setStatus] = useState<MetricsStatus | null>(null);
  const [loading, setLoading] = useState(false);

  const check = useCallback(async () => {
    setLoading(true);
    try {
      const data = await apiClient.metrics.check();
      setStatus(data);
    } catch (err) {
      console.error('Metrics недоступны', err);
    } finally {
      setLoading(false);
    }
  }, []);

  return { status, loading, check };
};
