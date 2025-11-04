import { StatusCard } from '../../shared/ui/status_card';
import type { BackendStatus, MetricsStatus } from '../../shared/types';

type Props = {
  backendStatus: BackendStatus | null;
  metricsStatus: MetricsStatus | null;
  wsConnected: boolean;
  wsMessage: string | null;
  backendError: string | null;
  metricsLoading: boolean;
  backendLoading: boolean;
};

export const StatusCards = ({
  backendStatus,
  metricsStatus,
  wsConnected,
  wsMessage,
  backendError,
  metricsLoading,
  backendLoading,
}: Props) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <StatusCard
        title="Backend Status"
        isOnline={backendStatus?.ok}
        isLoading={backendLoading}
        error={backendError || null}
        statusText={backendStatus?.ok ? 'Online' : 'Offline'}
      />

      <StatusCard
        title="ClickHouse"
        isOnline={metricsStatus?.clickhouse === 'up'}
        isLoading={metricsLoading}
        statusText={metricsStatus?.clickhouse}
      />

      <StatusCard
        title="WebSocket"
        isOnline={wsConnected}
        isLoading={false}
        message={wsMessage || undefined}
        statusText={wsConnected ? 'Подключен' : 'Отключен'}
      />
    </div>
  );
};
