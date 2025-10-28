type Props = {
  title: string;
  isOnline?: boolean;
  isLoading: boolean;
  error?: string | null;
  message?: string;
  statusText?: string;
};

export const StatusCard = ({ title, isOnline, isLoading, error, message, statusText }: Props) => {
  return (
    <div className="bg-gradient-to-br from-white/15 to-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-xl">
      <h2 className="text-xl font-bold text-white mb-4 flex items-center">
        <span className="w-2 h-2 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full mr-3"></span>
        {title}
      </h2>
      {isLoading ? (
        <div className="flex items-center gap-3">
          <div className="w-4 h-4 border-2 border-purple-400 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-300">Проверка...</p>
        </div>
      ) : (
        <>
          <div className="flex items-center gap-3">
            <div
              className={`w-4 h-4 rounded-full shadow-lg ${isOnline ? 'bg-gradient-to-r from-green-400 to-emerald-500' : 'bg-gradient-to-r from-red-400 to-red-500'}`}
            />
            <span className="text-white font-semibold">
              {statusText || (isOnline ? 'Online' : 'Offline')}
            </span>
          </div>
          {error && (
            <div className="mt-3 p-3 bg-red-500/20 border border-red-500/30 rounded-lg">
              <p className="text-red-300 text-sm">{error}</p>
            </div>
          )}
          {message && (
            <div className="mt-3 p-3 bg-blue-500/20 border border-blue-500/30 rounded-lg">
              <p className="text-blue-200 text-sm break-words">{message}</p>
            </div>
          )}
        </>
      )}
    </div>
  );
};
