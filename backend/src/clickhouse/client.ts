import { createClient, type ClickHouseClient } from '@clickhouse/client';

let client: ClickHouseClient | null = null;

export function getClickHouseClient(): ClickHouseClient {
  if (client) return client;
  const url = process.env.CLICKHOUSE_URL ?? 'http://localhost:8123';
  const username = process.env.CLICKHOUSE_USER ?? 'default';
  const password = process.env.CLICKHOUSE_PASSWORD ?? '';
  const database = process.env.CLICKHOUSE_DATABASE ?? 'default';

  client = createClient({
    url,
    username,
    password,
    compression: { response: true },
    database,
  });
  return client;
}

export async function pingClickHouse(): Promise<boolean> {
  const ch = getClickHouseClient();
  const res = await ch.ping();
  return res.success;
}
