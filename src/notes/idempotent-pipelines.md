---
title: Idempotent pipelines: the first property I check
date: 2026-12-07
summary: If running a job twice gives you a different answer than running it once, every retry, backfill and late file becomes an incident.
draft: true
---

Most pipeline failures I have seen were not caused by bad logic. They were caused by a job that ran **twice**: a retry after a timeout, a manual re-run after a fix, an orchestrator that lost track of state. If the job appends blindly, you now have duplicate rows and nobody notices until a dashboard is wrong.

So the first question I ask about any pipeline is simple: *what happens if this runs again with the same input?*

[Add a short example from your own work here: a time a re-run caused a problem, or a pipeline you made safe to re-run.]

## What idempotent means in practice

A job is idempotent when running it once or ten times for the same input produces the same final state. For batch pipelines that usually comes down to three habits.

### 1. Write by partition, not by append

Instead of inserting new rows, overwrite the slice of data the run is responsible for, usually a date partition.

```sql
-- Re-running this for the same day replaces the day; it never duplicates it.
DELETE FROM analytics.orders_daily WHERE order_date = '{{ ds }}';

INSERT INTO analytics.orders_daily
SELECT order_date, customer_id, SUM(amount) AS revenue
FROM raw.orders
WHERE order_date = '{{ ds }}'
GROUP BY order_date, customer_id;
```

Most warehouses also support `MERGE` or `INSERT OVERWRITE`, which do the same thing in one atomic statement.

### 2. Key every row

If a table has no natural key, a re-run cannot tell a new row from a duplicate. Decide the grain ("one row per order line per day") and enforce it with a unique key or a test. In dbt that is two lines:

```yaml
- name: order_line_id
  tests: [unique, not_null]
```

### 3. Derive time from the run, not from the clock

`CURRENT_DATE` inside a transformation means a backfill for last March quietly processes today instead. Pass the logical run date in (Airflow's `{{ ds }}`, a dbt variable, a job parameter) and use it everywhere.

## A quick checklist

- Can I re-run yesterday's job right now without cleaning anything up first?
- Can I backfill a month by running the same job thirty times?
- Does every table have a declared grain and a test for it?
- Is "now" a parameter rather than a function call?

If all four answers are yes, retries stop being scary, and backfills become a routine command instead of a project.

[Close with what you would tell someone building their first production pipeline.]
