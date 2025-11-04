import { Router } from 'express';
import { ServiceBroker } from 'moleculer';
import { createHealthRouter } from './health.route';
import { createMetricsRouter } from './metrics.route';
import { createApiRouter } from './api.route';

export function createRoutes(broker: ServiceBroker): Router {
  const router = Router();

  router.use(createHealthRouter());
  router.use(createMetricsRouter(broker));
  router.use('/api', createApiRouter(broker));

  return router;
}
