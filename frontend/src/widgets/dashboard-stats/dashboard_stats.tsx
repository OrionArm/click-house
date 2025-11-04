import type { DashboardData } from '../../shared/types';

type Props = {
  data: DashboardData;
};

export const DashboardStats = ({ data }: Props) => {
  if (!data.success || !data.stats) {
    return null;
  }

  return (
    <div className="mt-8 bg-gradient-to-r from-white/10 to-purple-500/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20 shadow-2xl">
      <h3 className="text-3xl font-bold text-white mb-6 text-center">Статистика ClickHouse</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-black/20 rounded-lg p-4">
          <div className="text-gray-400 text-sm mb-2">Количество таблиц</div>
          <div className="text-3xl font-bold text-white">{data.stats.tablesCount}</div>
        </div>
        <div className="bg-black/20 rounded-lg p-4">
          <div className="text-gray-400 text-sm mb-2">Размер базы данных</div>
          <div className="text-3xl font-bold text-white">{data.stats.databaseSize}</div>
        </div>
        {data.metrics?.clickhouse.latency && (
          <div className="bg-black/20 rounded-lg p-4">
            <div className="text-gray-400 text-sm mb-2">Задержка</div>
            <div className="text-3xl font-bold text-white">{data.metrics.clickhouse.latency}ms</div>
          </div>
        )}
      </div>
    </div>
  );
};
