import { ServiceSchema, Context } from 'moleculer';

type ApiServiceSchema = ServiceSchema & {
  name: string;
};

export const apiService: ApiServiceSchema = {
  name: 'api',

  actions: {
    /**
     * Получение данных для дашборда
     */
    async getDashboard(ctx: Context): Promise<any> {
      try {
        const [metrics, stats] = await Promise.allSettled([
          ctx.call('metrics.getAll'),
          ctx.call('clickhouse.getStats').catch(() => null),
        ]);

        return {
          success: true,
          metrics: metrics.status === 'fulfilled' ? metrics.value : null,
          stats: stats.status === 'fulfilled' ? stats.value : null,
          timestamp: Date.now(),
        };
      } catch (error) {
        return {
          success: false,
          error: error instanceof Error ? error.message : 'Unknown error',
          timestamp: Date.now(),
        };
      }
    },

    /**
     * Получение списка таблиц
     */
    async getTables(ctx: Context): Promise<any> {
      try {
        const result = await ctx.call('clickhouse.getTables');
        return {
          success: true,
          ...(result as Record<string, unknown>),
        };
      } catch (error) {
        return {
          success: false,
          error: error instanceof Error ? error.message : 'Unknown error',
          tables: [],
        };
      }
    },

    /**
     * Получение информации о таблице
     */
    async getTableInfo(ctx: Context<{ table: string }>): Promise<any> {
      try {
        const result = await ctx.call('clickhouse.getTableInfo', ctx.params);
        return result;
      } catch (error) {
        return {
          success: false,
          error: error instanceof Error ? error.message : 'Unknown error',
        };
      }
    },

    /**
     * Выполнение SQL запроса
     */
    async executeQuery(
      ctx: Context<{ query: string; params?: Record<string, any> }>,
    ): Promise<any> {
      try {
        const result = await ctx.call('clickhouse.query', ctx.params);
        return result;
      } catch (error) {
        return {
          success: false,
          error: error instanceof Error ? error.message : 'Unknown error',
        };
      }
    },
  },
};
