CREATE DATABASE IF NOT EXISTS demo;

CREATE TABLE IF NOT EXISTS demo.events
(
	`ts` DateTime DEFAULT now(),
	`user_id` UInt64,
	`event` String,
	`props` JSON
)
ENGINE = MergeTree
PARTITION BY toYYYYMM(ts)
ORDER BY (user_id, ts)
SETTINGS index_granularity = 8192;

CREATE TABLE IF NOT EXISTS demo.events_by_day
(
	`day` Date,
	`user_id` UInt64,
	`events` UInt64
)
ENGINE = SummingMergeTree()
PARTITION BY toYYYYMM(day)
ORDER BY (day, user_id);

CREATE MATERIALIZED VIEW IF NOT EXISTS demo.mv_events_by_day
TO demo.events_by_day
AS
SELECT
	toDate(ts) AS day,
	user_id,
	count() AS events
FROM demo.events
GROUP BY day, user_id;
