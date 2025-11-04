import { useState, useCallback } from 'react';
import { apiClient } from '../../shared/api/client';
import type { BackendStatus } from '../../shared/types';

export const useHealthCheck = () => {
  const [status, setStatus] = useState<BackendStatus | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const check = useCallback(async () => {
    setLoading(true);
    try {
      const data = await apiClient.health.check();
      setStatus(data);
      setError(null);
    } catch (err) {
      setError('Backend недоступен');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  return { status, error, loading, check };
};
