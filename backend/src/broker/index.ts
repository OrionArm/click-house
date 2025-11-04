import { ServiceBroker } from 'moleculer';
import { logger } from '../logger';
import { clickhouseService } from '../services/clickhouse.service';
import { metricsService } from '../services/metrics.service';
import { apiService } from '../services/api.service';

export async function createBroker(): Promise<ServiceBroker> {
  const broker = new ServiceBroker({
    logger: false,
    transporter: process.env.MOLECULER_TRANSPORTER ?? undefined,
    nodeID: process.env.MOLECULER_NODEID ?? undefined,
    logLevel:
      (process.env.MOLECULER_LOGLEVEL as
        | 'fatal'
        | 'error'
        | 'warn'
        | 'info'
        | 'debug'
        | 'trace'
        | undefined) ?? 'info',
  });

  // Регистрация всех сервисов
  broker.createService(clickhouseService);
  broker.createService(metricsService);
  broker.createService(apiService);

  // Старт брокера
  await broker.start();
  logger.info(
    'Moleculer broker started with services: clickhouse, metrics, api',
  );

  return broker;
}
