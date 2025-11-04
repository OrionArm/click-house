import { useEffect } from 'react';
import { StatusCards } from '../../widgets/status-cards/status_cards';
import { DashboardStats } from '../../widgets/dashboard-stats/dashboard_stats';
import { TablesList } from '../../widgets/tables-list/tables_list';
import { InfoSection } from '../../widgets/info-section/info_section';
import { ActionButtons } from '../../shared/ui/action_buttons';
import { useWebSocket } from '../../features/websocket-connection/use-websocket';
import { useHealthCheck } from '../../features/health-check/use-health-check';
import { useMetricsCheck } from '../../features/metrics-check/use-metrics-check';
import { useDashboardLoad } from '../../features/dashboard-load/use-dashboard-load';
import { useTablesLoad } from '../../features/tables-load/use-tables-load';

export const DashboardPage = () => {
  const { connected: wsConnected, message: wsMessage } = useWebSocket();
  const {
    status: backendStatus,
    error: backendError,
    loading: backendLoading,
    check: checkHealth,
  } = useHealthCheck();
  const { status: metricsStatus, loading: metricsLoading, check: checkMetrics } = useMetricsCheck();
  const { data: dashboardData, load: loadDashboard } = useDashboardLoad();
  const { data: tablesData, load: loadTables } = useTablesLoad();

  useEffect(() => {
    void checkHealth();
    void checkMetrics();
    void loadDashboard();
    void loadTables();

    const interval = setInterval(() => {
      void checkHealth();
      void checkMetrics();
      void loadDashboard();
      void loadTables();
    }, 5000);

    return () => clearInterval(interval);
  }, [checkHealth, checkMetrics, loadDashboard, loadTables]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8">
      <div className="max-w-6xl mx-auto ml-16">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent mb-12 text-center drop-shadow-lg">
          ClickHouse Study Project Dashboard
        </h1>

        <StatusCards
          backendStatus={backendStatus}
          metricsStatus={metricsStatus}
          wsConnected={wsConnected}
          wsMessage={wsMessage}
          backendError={backendError}
          metricsLoading={metricsLoading}
          backendLoading={backendLoading}
        />

        <ActionButtons
          onCheckBackend={() => {
            void checkHealth();
          }}
          onCheckMetrics={() => {
            void checkMetrics();
          }}
        />

        {dashboardData && dashboardData.success && <DashboardStats data={dashboardData} />}

        {tablesData && tablesData.success && <TablesList data={tablesData} />}

        <InfoSection />
      </div>
    </div>
  );
};
