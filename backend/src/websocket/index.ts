import http from 'http';
import { WebSocketServer } from 'ws';

export function setupWebSocket(server: http.Server): WebSocketServer | null {
  if ((process.env.WS_ENABLED ?? 'true').toLowerCase() !== 'true') {
    return null;
  }

  const wss = new WebSocketServer({ server, path: '/ws' });

  wss.on('connection', (socket) => {
    socket.send(JSON.stringify({ type: 'welcome', ts: Date.now() }));
  });

  return wss;
}
