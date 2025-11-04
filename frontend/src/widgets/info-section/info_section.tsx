export const InfoSection = () => {
  return (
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
              <span className="text-blue-400 mr-2">•</span>GET /api/dashboard - данные дашборда
            </li>
            <li className="flex items-center">
              <span className="text-blue-400 mr-2">•</span>GET /api/tables - список таблиц
            </li>
            <li className="flex items-center">
              <span className="text-blue-400 mr-2">•</span>POST /api/query - выполнение SQL запроса
            </li>
            <li className="flex items-center">
              <span className="text-blue-400 mr-2">•</span>WS /ws - WebSocket соединение
            </li>
          </ul>
        </div>
        <div className="space-y-4">
          <h4 className="text-xl font-semibold text-white mb-3 flex items-center">
            <span className="w-2 h-2 bg-purple-400 rounded-full mr-3"></span>
            Moleculer Сервисы
          </h4>
          <ul className="space-y-2">
            <li className="flex items-center">
              <span className="text-purple-400 mr-2">•</span>clickhouse - работа с ClickHouse
            </li>
            <li className="flex items-center">
              <span className="text-purple-400 mr-2">•</span>metrics - сбор метрик
            </li>
            <li className="flex items-center">
              <span className="text-purple-400 mr-2">•</span>api - API сервис для фронтенда
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
