import { useState, useEffect } from 'react';
import axios from 'axios';
import { StatusCard } from '../ui/status_card';
import { ActionButtons } from '../ui/action_buttons';

type BackendStatus = {
  ok: boolean;
};

type MetricsStatus = {
  clickhouse: 'up' | 'down';
};

export default function App() {
  const [backendStatus, setBackendStatus] = useState<BackendStatus | null>(null);
  const [metricsStatus, setMetricsStatus] = useState<MetricsStatus | null>(null);
  const [wsConnected, setWsConnected] = useState(false);
  const [wsMessage, setWsMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Health check
  const checkHealth = async () => {
    try {
      const res = await axios.get<BackendStatus>('http://localhost:4000/health');
      setBackendStatus(res.data);
      setError(null);
    } catch (err) {
      setError('Backend недоступен');
      console.error(err);
    }
  };

  // Metrics check
  const checkMetrics = async () => {
    try {
      const res = await axios.get<MetricsStatus>('http://localhost:4000/metrics');
      setMetricsStatus(res.data);
    } catch (err) {
      console.error('Metrics недоступны', err);
    }
  };

  // WebSocket connection
  useEffect(() => {
    let ws: WebSocket | null = null;
    const connect = () => {
      ws = new WebSocket('ws://localhost:4000/ws');
      ws.onopen = () => {
        setWsConnected(true);
        setWsMessage('WebSocket подключен');
      };
      ws.onmessage = (event) => {
        const data = JSON.parse(event.data);
        setWsMessage(`Получено: ${JSON.stringify(data)}`);
      };
      ws.onerror = () => {
        setWsConnected(false);
        setWsMessage('WebSocket ошибка');
      };
      ws.onclose = () => {
        setWsConnected(false);
        // Переподключение через 3 секунды
        setTimeout(connect, 3000);
      };
    };
    connect();
    return () => ws?.close();
  }, []);

  useEffect(() => {
    checkHealth();
    checkMetrics();
    const interval = setInterval(() => {
      checkHealth();
      checkMetrics();
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8">
      <div className="max-w-6xl mx-auto ml-16">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent mb-12 text-center drop-shadow-lg">
          ClickHouse Study Project Dashboard
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <StatusCard
            title="Backend Status"
            isOnline={backendStatus?.ok}
            isLoading={backendStatus === null}
            error={error || null}
            statusText={backendStatus?.ok ? 'Online' : 'Offline'}
          />

          <StatusCard
            title="ClickHouse"
            isOnline={metricsStatus?.clickhouse === 'up'}
            isLoading={metricsStatus === null}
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

        <ActionButtons onCheckBackend={checkHealth} onCheckMetrics={checkMetrics} />

        {/* Info Section */}
        <div className="mt-16 bg-gradient-to-r from-white/10 to-purple-500/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20 shadow-2xl">
          <h3 className="text-3xl font-bold text-white mb-6 text-center">Информация о проекте</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-gray-200">
            <div className="space-y-4">
              <h4 className="text-xl font-semibold text-white mb-3 flex items-center">
                <span className="w-2 h-2 bg-blue-400 rounded-full mr-3"></span>
                API Эндпоинты
              </h4>
              <ul className="space-y-2">
                <li className="flex items-center">
                  <span className="text-blue-400 mr-2">•</span>GET /health - проверка сервера
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 mr-2">•</span>GET /metrics - метрики ClickHouse
                </li>
                <li className="flex items-center">
                  <span className="text-blue-400 mr-2">•</span>WS /ws - WebSocket соединение
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
