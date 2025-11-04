import { ServiceSchema, Context } from 'moleculer';

type MetricsServiceSchema = ServiceSchema & {
  name: string;
};

export const metricsService: MetricsServiceSchema = {
  name: 'metrics',

  actions: {
    /**
     * Получение метрик ClickHouse
     */
    async getClickHouseStatus(
      ctx: Context,
    ): Promise<{ clickhouse: 'up' | 'down' }> {
      try {
        const result = await ctx.call('clickhouse.ping');
        const pingResult = result as {
          success: boolean;
          latency?: number;
        };
        return {
          clickhouse: pingResult.success ? 'up' : 'down',
        };
      } catch {
        return {
          clickhouse: 'down',
        };
      }
    },

    /**
     * Получение всех метрик
     */
    async getAll(ctx: Context): Promise<any> {
      try {
        const [clickhouseStatus, clickhouseStats] = await Promise.allSettled([
          ctx.call('clickhouse.ping'),
          ctx.call('clickhouse.getStats').catch(() => null),
        ]);

        const pingResult =
          clickhouseStatus.status === 'fulfilled'
            ? (clickhouseStatus.value as {
                success: boolean;
                latency?: number;
              })
            : null;

        const statsResult =
          clickhouseStats.status === 'fulfilled'
            ? (clickhouseStats.value as {
                success: boolean;
                tablesCount: number;
                databaseSize: string;
                databaseBytes: number;
              })
            : null;

        return {
          clickhouse: {
            status: pingResult?.success ? 'up' : 'down',
            latency: pingResult?.latency ?? null,
            stats: statsResult ?? null,
          },
        };
      } catch (error) {
        return {
          clickhouse: {
            status: 'down',
            error: error instanceof Error ? error.message : 'Unknown error',
          },
        };
      }
    },
  },
};
