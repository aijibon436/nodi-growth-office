# ADR-002: Why BullMQ for Training Jobs (Not Cron)

## Status
Accepted

## Context
We needed to schedule 20 recurring jobs (5 agents × 4 training blocks) every weekday. Options:
- Linux cron jobs (curl to API endpoints)
- node-cron within the server process
- BullMQ with Redis backend
- systemd timers

## Decision
Use **BullMQ** backed by Redis.

## Reasoning
| Concern | Solved By | Why Not Cron |
|---------|-----------|--------------|
| Job visibility & monitoring | BullMQ dashboard (via Bull Board) | Cron has zero visibility — "did it run?" is a mystery |
| Retry on failure | BullMQ auto-retries (configurable) | Cron must be re-triggered manually or via complex bash |
| Job metadata (what was the output?) | BullMQ stores job return data | Cron only knows exit code |
| Rate limiting / concurrency | BullMQ worker concurrency setting | Cron runs everything at once, no control |
| Queue management (pause/resume/remove) | BullMQ API | Cron requires editing crontab |
| Recurring schedule updates via API | BullMQ repeatable jobs API | Cron requires SSH + editing crontab |
| Job dependencies ("scan must finish before deep") | BullMQ flow producer | Cron requires manual sequencing with timestamps |

## Consequences
- **Positive:** Full visibility into training progress. PM can see which agents completed which blocks.
- **Positive:** Auto-retry means a failed training job retries without manual intervention.
- **Positive:** Can add Bull Board UI for a live "training status" dashboard.
- **Negative:** BullMQ depends on Redis (already running). Redis restart means jobs replay from last saved state.
- **Neutral:** 20 recurring jobs × 5 days = 100 job executions/week. BullMQ handles this trivially.
