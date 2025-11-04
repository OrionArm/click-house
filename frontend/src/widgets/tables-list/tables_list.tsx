import type { TablesData } from '../../shared/types';

type Props = {
  data: TablesData;
};

export const TablesList = ({ data }: Props) => {
  if (!data.success || data.tables.length === 0) {
    return null;
  }

  return (
    <div className="mt-8 bg-gradient-to-r from-white/10 to-purple-500/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20 shadow-2xl">
      <h3 className="text-3xl font-bold text-white mb-6 text-center">Таблицы в базе данных</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.tables.map((table) => (
          <div
            key={table}
            className="bg-black/20 rounded-lg p-4 hover:bg-black/30 transition-colors cursor-pointer"
          >
            <div className="text-white font-semibold">{table}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
