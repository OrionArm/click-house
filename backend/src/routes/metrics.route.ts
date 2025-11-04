import { Router } from 'express';
import { StatusCodes } from 'http-status-codes';
import { ServiceBroker } from 'moleculer';
import { logger } from '../logger';

export function createMetricsRouter(broker: ServiceBroker): Router {
  const router = Router();

  router.get('/metrics', (_req, res) => {
    void (async () => {
      try {
        const result = await broker.call('metrics.getClickHouseStatus');
        res.status(StatusCodes.OK).json(result);
      } catch (error) {
        logger.error({ error }, 'Failed to get metrics');
        res.status(StatusCodes.OK).json({ clickhouse: 'down' });
      }
    })();
  });

  return router;
}
