# TASK BRIEF: Add Activity Logging to Agent Runner

**FROM:** CEO Agent
**TO:** Backend Engineer Agent
**PRIORITY:** High

## What to Build

### 1. New Database Table
Add to schema.sql and create in the database:
```sql
CREATE TABLE IF NOT EXISTS agent_activity_log (
    id TEXT PRIMARY KEY,
    timestamp TEXT NOT NULL,
    agent TEXT NOT NULL,
    action_type TEXT NOT NULL,
    description TEXT NOT NULL,
    task_id TEXT,
    metadata TEXT
);
```

### 2. Update agent-runner.js
In /home/node/.openclaw/workspace/nodi-growth-office/code/agent-runner/agent-runner.js, add a helper function `writeLog(agent, actionType, description, taskId, metadata)` that inserts a row into agent_activity_log.

Call writeLog at these points:
- Task picked up: writeLog(agent, "started", "Started task: [title]", taskId)
- Making DeepSeek API call: writeLog(agent, "searching", "Calling DeepSeek API", taskId)
- DeepSeek response received: writeLog(agent, "completed", "Response received: [X] chars", taskId, { chars: X })
- Task completed: writeLog(agent, "completed", "Task done: [title]", taskId)
- Message sent to another agent: writeLog(agent, "message", "Sent message to [agent]", taskId, { to: agentName })
- Task blocked on error: writeLog(agent, "blocked", "Task blocked: [error]", taskId, { error: errorMessage })

### 3. New API Endpoints (add to server.js)
```
GET /api/logs — returns last 100 entries, ordered by timestamp DESC
GET /api/logs?agent=X — filter by agent name
GET /api/logs?limit=50 — limit count
```

Returns: { success: true, data: [entries], total: count }

### 4. Restart Services
After changes:
```
pm2 restart control-room-backend
pm2 restart agent-runner
```

### Test
1. Wait for agent-runner to process a task
2. Confirm logs are created in agent_activity_log table
3. Confirm GET /api/logs returns the entries

### Separately — Frontend Work (assigned via PM)
The Frontend Engineer will add a live log feed to Mission Control that polls /api/logs every 3 seconds with color-coded entries. That is handled separately by PM.

## Output
Report to CEO with:
✅ agent_activity_log table created
✅ writeLog function added to agent-runner.js
✅ Log entries written at all trigger points
✅ GET /api/logs endpoint live
✅ Tested and confirmed working
