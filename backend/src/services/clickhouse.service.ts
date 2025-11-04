import { ServiceSchema, Context } from 'moleculer';
import { getClickHouseClient } from '../clickhouse/client';
import { logger } from '../logger';

type ClickHouseServiceSchema = ServiceSchema & {
  name: string;
};

export const clickhouseService: ClickHouseServiceSchema = {
  name: 'clickhouse',

  actions: {
    /**
     * Проверка доступности ClickHouse
     */
    async ping(_ctx: Context): Promise<{ success: boolean; latency?: number }> {
      const start = Date.now();
      try {
        const client = getClickHouseClient();
        const result = await client.ping();
        const latency = Date.now() - start;

        return {
          success: result.success,
          latency,
        };
      } catch (error) {
        logger.error({ error }, 'ClickHouse ping failed');
        return {
          success: false,
          latency: Date.now() - start,
        };
      }
    },

    /**
     * Выполнение произвольного SQL запроса
     */
    async query(
      ctx: Context<{ query: string; params?: Record<string, any> }>,
    ): Promise<any> {
      const { query, params } = ctx.params;

      if (!query) {
        throw new Error('Query is required');
      }

      try {
        const client = getClickHouseClient();
        const result = await client.query({
          query,
          query_params: params || {},
          format: 'JSONEachRow',
        });

        const data = await result.json();
        return {
          success: true,
          data,
        };
      } catch (error) {
        logger.error({ error, query }, 'ClickHouse query failed');
        throw error;
      }
    },

    /**
     * Получение списка таблиц
     */
    async getTables(_ctx: Context): Promise<{ tables: string[] }> {
      try {
        const client = getClickHouseClient();
        const result = await client.query({
          query: 'SHOW TABLES',
          format: 'JSONEachRow',
        });

        const data = await result.json();
        return {
          tables: (data as Array<{ name: string }>).map((row) => row.name),
        };
      } catch (error) {
        logger.error({ error }, 'Failed to get tables');
        throw error;
      }
    },

    /**
     * Получение информации о таблице
     */
    async getTableInfo(ctx: Context<{ table: string }>): Promise<any> {
      const { table } = ctx.params;

      if (!table) {
        throw new Error('Table name is required');
      }

      try {
        const client = getClickHouseClient();
        const result = await client.query({
          query: `DESCRIBE TABLE ${table}`,
          format: 'JSONEachRow',
        });

        const data = await result.json();
        return {
          success: true,
          table,
          schema: data,
        };
      } catch (error) {
        logger.error({ error, table }, 'Failed to get table info');
        throw error;
      }
    },

    /**
     * Получение статистики базы данных
     */
    async getStats(_ctx: Context): Promise<any> {
      try {
        const client = getClickHouseClient();

        // Получаем количество таблиц
        const tablesResult = await client.query({
          query:
            'SELECT count() as count FROM system.tables WHERE database = currentDatabase()',
          format: 'JSONEachRow',
        });
        const tablesData = await tablesResult.json();

        // Получаем размер базы данных
        const sizeResult = await client.query({
          query: `
            SELECT 
              formatReadableSize(sum(bytes)) as size,
              sum(bytes) as bytes
            FROM system.parts 
            WHERE database = currentDatabase() AND active
          `,
          format: 'JSONEachRow',
        });
        const sizeData = await sizeResult.json();

        return {
          success: true,
          tablesCount: parseInt(
            (tablesData as Array<{ count: string }>)[0]?.count || '0',
            10,
          ),
          databaseSize:
            (sizeData as Array<{ size: string; bytes: string }>)[0]?.size ||
            '0 B',
          databaseBytes: parseInt(
            (sizeData as Array<{ size: string; bytes: string }>)[0]?.bytes ||
              '0',
            10,
          ),
        };
      } catch (error) {
        logger.error({ error }, 'Failed to get database stats');
        throw error;
      }
    },
  },
};
