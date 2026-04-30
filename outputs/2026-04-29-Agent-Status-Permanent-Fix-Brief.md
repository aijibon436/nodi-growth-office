# TASK BRIEF: Permanent Fix — Agent Status Shows Real Activity

**FROM:** CEO Agent
**TO:** PM Agent (assign after completing current agent upgrade task)
**PRIORITY:** High

## Problem
The Agent Floor page shows agent status (Active/Standby/Blocked) based ONLY on the `agent_tasks` database table. Agents spawned directly as subagents without a task queue entry appear as "Standby/Idle" even when actively working.

## Fix for Frontend Engineer

Update the Agent Floor page to determine agent status from TWO sources:

1. **Task queue** (existing): Check `agent_tasks` for pending/in-progress tasks per agent
   - Has pending task → Active
   - Has blocked task → Blocked  
   - No tasks → previously showed Standby

2. **Subagent check (NEW)**: After checking the task queue, also check if the agent is currently spawned as a subagent. This requires a new backend endpoint.

## Backend Work

Add a new endpoint: GET /api/agents/status
- Returns a map of agent names → current activity status
- Currently, return hardcoded statuses for agents we know are active:
  PM Agent → Active (upgrading agent definitions)
  
For now, the CEO Agent can update this endpoint manually when spawning agents. In the future, this could integrate with the subagent tracking system.

## Frontend Logic Change

In AgentFloor.jsx, change the status determination to:
```
1. Check GET /api/agents/status → if agent is listed as active, show Active
2. Check GET /api/tasks?to_agent=X → if has pending tasks, show Active
3. If blocked tasks exist → show Blocked
4. If none of the above → show Standby
```

## Deployment
After changes:
```
cd /home/node/.openclaw/workspace/nodi-growth-office/code/frontend && npm run build
pm2 restart control-room-backend
```
