import { Router } from 'express';
import { StatusCodes } from 'http-status-codes';
import { ServiceBroker } from 'moleculer';
import { logger } from '../logger';
import { QueryRequestBody } from '../types';

export function createApiRouter(broker: ServiceBroker): Router {
  const router = Router();

  // Dashboard данные
  router.get('/dashboard', (_req, res) => {
    void (async () => {
      try {
        const result = await broker.call('api.getDashboard');
        res.status(StatusCodes.OK).json(result);
      } catch (error) {
        logger.error({ error }, 'Failed to get dashboard data');
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
          error: 'Failed to get dashboard data',
        });
      }
    })();
  });

  // Получение списка таблиц
  router.get('/tables', (_req, res) => {
    void (async () => {
      try {
        const result = await broker.call('api.getTables');
        res.status(StatusCodes.OK).json(result);
      } catch (error) {
        logger.error({ error }, 'Failed to get tables');
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
          error: 'Failed to get tables',
        });
      }
    })();
  });

  // Получение информации о таблице
  router.get('/tables/:table', (req, res) => {
    void (async () => {
      try {
        const result = await broker.call('api.getTableInfo', {
          table: req.params.table,
        });
        res.status(StatusCodes.OK).json(result);
      } catch (error) {
        logger.error({ error }, 'Failed to get table info');
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
          error: 'Failed to get table info',
        });
      }
    })();
  });

  // Выполнение SQL запроса
  router.post('/query', (req, res) => {
    void (async () => {
      const { query, params } = (req.body as QueryRequestBody) ?? {};

      if (!query) {
        return res.status(StatusCodes.BAD_REQUEST).json({
          error: 'Query is required',
        });
      }

      try {
        const result = await broker.call('api.executeQuery', { query, params });
        res.status(StatusCodes.OK).json(result);
      } catch (error) {
        logger.error({ error }, 'Failed to execute query');
        res.status(StatusCodes.INTERNAL_SERVER_ERROR).json({
          error: 'Failed to execute query',
          message: error instanceof Error ? error.message : 'Unknown error',
        });
      }
    })();
  });

  return router;
}
