import { useState, useEffect } from 'react';
import { WS_URL } from '../../shared/api/client';

export const useWebSocket = () => {
  const [connected, setConnected] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    let ws: WebSocket | null = null;
    const connect = () => {
      ws = new WebSocket(WS_URL);
      ws.onopen = () => {
        setConnected(true);
        setMessage('WebSocket подключен');
      };
      ws.onmessage = (event) => {
        const data: unknown = JSON.parse(event.data as string);
        setMessage(`Получено: ${JSON.stringify(data)}`);
      };
      ws.onerror = () => {
        setConnected(false);
        setMessage('WebSocket ошибка');
      };
      ws.onclose = () => {
        setConnected(false);
        setTimeout(connect, 3000);
      };
    };
    connect();
    return () => ws?.close();
  }, []);

  return { connected, message };
};
