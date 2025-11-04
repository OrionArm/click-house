import express from 'express';
import compression from 'compression';
import cors from 'cors';
import helmet from 'helmet';

export function setupMiddleware(app: express.Application): void {
  app.disable('x-powered-by');
  app.use(helmet());
  app.use(compression());
  app.use(cors());
  app.use(express.json({ limit: '1mb' }));
}
