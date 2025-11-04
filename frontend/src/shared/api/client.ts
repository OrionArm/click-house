import axios from 'axios';
import type { BackendStatus, MetricsStatus, DashboardData, TablesData } from '../types';

const API_BASE_URL = 'http://localhost:4000';

export const apiClient = {
  health: {
    check: async (): Promise<BackendStatus> => {
      const res = await axios.get<BackendStatus>(`${API_BASE_URL}/health`);
      return res.data;
    },
  },
  metrics: {
    check: async (): Promise<MetricsStatus> => {
      const res = await axios.get<MetricsStatus>(`${API_BASE_URL}/metrics`);
      return res.data;
    },
  },
  dashboard: {
    load: async (): Promise<DashboardData> => {
      const res = await axios.get<DashboardData>(`${API_BASE_URL}/api/dashboard`);
      return res.data;
    },
  },
  tables: {
    load: async (): Promise<TablesData> => {
      const res = await axios.get<TablesData>(`${API_BASE_URL}/api/tables`);
      return res.data;
    },
  },
};

export const WS_URL = 'ws://localhost:4000/ws';
