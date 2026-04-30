# ADR-001: Why PostgreSQL + Redis (Not Just One)

## Status
Accepted

## Context
We needed a data layer for 40 agents to communicate, learn, and coordinate. Options considered:
- PostgreSQL alone
- Redis alone
- SQLite (existing tech debt)
- Both PostgreSQL + Redis

## Decision
Use **both** PostgreSQL + Redis, each for what they're best at.

## Reasoning
| Concern | Solved By | Why Not the Other |
|---------|-----------|-------------------|
| Durable event history (team_events) | PostgreSQL | Redis is in-memory — data lost on restart |
| Complex queries (decision search, memory recall) | PostgreSQL | Redis lacks JOINs, filtering, full-text search |
| JSONB + GIN indexes for flexible metadata | PostgreSQL | Redis has limited JSON querying |
| pgvector for semantic search | PostgreSQL | Redis has Redisearch but less mature |
| Real-time pub/sub (agent-to-agent) | Redis | PostgreSQL LISTEN/NOTIFY is slower, no channel patterns |
| Sub-millisecond cache (dashboard data) | Redis | PostgreSQL query takes 5-50ms |
| BullMQ job scheduling | Redis (backed by Redis) | PostgreSQL cron-based (pg_cron) harder to manage |
| Ephemeral short-term memory (24h TTL) | Redis pattern (pg also with TTL) | PostgreSQL requires cleanup jobs for TTL |

## Consequences
- **Positive:** Best of both worlds. Pub/sub events are instant. Event history is permanent and searchable.
- **Positive:** Redis acts as cache layer reducing PG query load for dashboard.
- **Neutral:** Two services to maintain instead of one. Both already installed and running.
- **Negative:** Data consistency between PG and Redis is not transactional (event published to Redis first, then logged to PG). Acceptable because Redis events are ephemeral warnings, PG is source of truth.
