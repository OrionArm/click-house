import http from 'http';
import express from 'express';

import { config } from './config';
import { logger } from './logger';
import { setupMiddleware } from './middleware';
import { createRoutes } from './routes';
import { createBroker } from './broker';
import { setupWebSocket } from './websocket';

async function bootstrap() {
  const app = express();
  setupMiddleware(app);

  // Создание и настройка брокера
  const broker = await createBroker();

  // Настройка маршрутов
  app.use(createRoutes(broker));

  const server = http.createServer(app);
  setupWebSocket(server);

  server.listen(config.PORT, config.HOST, () => {
    logger.info({ port: config.PORT, host: config.HOST }, 'Backend started');
  });
}

bootstrap().catch((err) => {
  logger.error(err, 'Fatal error');
  process.exit(1);
});
