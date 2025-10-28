import http from 'http';
import express from 'express';
import compression from 'compression';
import cors from 'cors';
import helmet from 'helmet';
import { StatusCodes } from 'http-status-codes';
import { WebSocketServer } from 'ws';
import { ServiceBroker } from 'moleculer';

import { config } from './config';
import { logger } from './logger';
import { pingClickHouse } from './clickhouse/client';

async function bootstrap() {
	const app = express();
	app.disable('x-powered-by');
	app.use(helmet());
	app.use(compression());
	app.use(cors());
	app.use(express.json({ limit: '1mb' }));

	app.get('/health', (_req, res) => {
		res.status(StatusCodes.OK).json({ ok: true });
	});

	app.get('/metrics', async (_req, res) => {
		const ch = await pingClickHouse().catch(() => false);
		res.status(StatusCodes.OK).json({ clickhouse: ch ? 'up' : 'down' });
	});

	const server = http.createServer(app);

	if ((process.env.WS_ENABLED ?? 'true').toLowerCase() === 'true') {
		const wss = new WebSocketServer({ server, path: '/ws' });
		wss.on('connection', (socket) => {
			socket.send(JSON.stringify({ type: 'welcome', ts: Date.now() }));
		});
	}

	const broker = new ServiceBroker({
		logger: false,
		transporter: process.env.MOLECULER_TRANSPORTER ?? undefined,
		nodeID: process.env.MOLECULER_NODEID ?? undefined,
		logLevel: (process.env.MOLECULER_LOGLEVEL as any) ?? 'info',
	});

	broker.createService({
		name: 'ping',
		actions: {
			pong() {
				return { ts: Date.now() };
			},
		},
	});

	await broker.start();

	server.listen(config.PORT, config.HOST, () => {
		logger.info({ port: config.PORT, host: config.HOST }, 'Backend started');
	});
}

bootstrap().catch((err) => {
	logger.error(err, 'Fatal error');
	process.exit(1);
});
