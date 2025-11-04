import { Router } from 'express';
import { StatusCodes } from 'http-status-codes';

export function createHealthRouter(): Router {
  const router = Router();

  router.get('/health', (_req, res) => {
    res.status(StatusCodes.OK).json({ ok: true });
  });

  return router;
}
