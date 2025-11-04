type Props = {
  onCheckBackend: () => void;
  onCheckMetrics: () => void;
};

export const ActionButtons = ({ onCheckBackend, onCheckMetrics }: Props) => {
  return (
    <div className="mt-12 flex gap-6 justify-center">
      <button
        onClick={onCheckBackend}
        className="px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-xl font-bold text-lg shadow-lg"
      >
        🔍 Проверить Backend
      </button>
      <button
        onClick={onCheckMetrics}
        className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl font-bold text-lg shadow-lg"
      >
        📊 Проверить Metrics
      </button>
    </div>
  );
};
