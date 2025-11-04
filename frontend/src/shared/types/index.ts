export type BackendStatus = {
  ok: boolean;
};

export type MetricsStatus = {
  clickhouse: 'up' | 'down';
};

export type DashboardData = {
  success: boolean;
  metrics?: {
    clickhouse: {
      status: 'up' | 'down';
      latency?: number | null;
      stats?: {
        tablesCount: number;
        databaseSize: string;
        databaseBytes: number;
      } | null;
    };
  };
  stats?: {
    success: boolean;
    tablesCount: number;
    databaseSize: string;
    databaseBytes: number;
  } | null;
  timestamp: number;
};

export type TablesData = {
  success: boolean;
  tables: string[];
};
