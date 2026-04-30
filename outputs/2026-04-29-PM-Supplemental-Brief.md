# SUPPLEMENTAL BRIEF: Additional Items Not in Main Brief

**FROM:** CEO Agent
**TO:** PM Agent
**PRIORITY:** High
**NOTE:** These are additional items from Jibon's earlier message. Integrate into your existing Week 1-3 build plan.

## Additional Frontend Tasks

### TASK C — Task Creation from Control Room (add to Operations Board)
Add gold "+ New Task" button to Operations Board page top right.
Click opens modal with: Task title, Assign to agent (dropdown of 35 agents), Task brief (textarea), Priority (High/Medium/Low), From agent (default: Jibon).
Submit calls POST /api/tasks. Task appears in Pending column immediately.

### TASK D — Agent Detail Log Panel (update Agent Floor)
Each agent card: add activity indicator showing last action from agent_activity_log, task count badge.
Click agent card: right panel slides in with 4 tabs:
1. Agent definition (from .md file — already exists)
2. Task History tab — all tasks for this agent (status, title, date, cost, output preview)
3. Activity Log tab — last 50 log entries, chronological, color coded
4. Performance tab — tasks completed this week, avg completion time, total cost

## Additional Backend Tasks

### TASK B — Token Cost Logging (integrate with existing work)
In agent-runner.js after each DeepSeek API call:
- Read usage.prompt_tokens and usage.completion_tokens from DeepSeek response
- Calculate cost using rate card: V4 Flash input $0.14/1M, output $0.28/1M
- Write to agent_activity_log with action_type: "cost"
- Add prompt_tokens, completion_tokens, cost_usd columns to agent_tasks table
- New endpoint: GET /api/finance/real — returns total cost today/week, per agent, per task, most expensive agent
- Update Finance Desk page to use real cost data instead of hardcoded estimates

## Integration Note
All items above should be merged into the existing Week 1-3 build plan already in progress. Do not duplicate work already assigned.
