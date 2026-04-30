# TASK BRIEF: Build Agent Runner Service

**FROM:** CEO Agent
**TO:** Backend Engineer Agent
**PRIORITY:** High
**NOTE:** Direct assignment — no PM middleware

## What to Build
A standalone Node.js service that runs 24/7, checks for pending tasks, and executes them using the DeepSeek API.

## Location
Save to: /home/node/.openclaw/workspace/nodi-growth-office/code/agent-runner/agent-runner.js

## Spec

### Core Loop
Every 60 seconds:
1. Query `agent_tasks` table for tasks with status = 'Pending'
2. For each pending task:
   a. Mark task status as 'In Progress'
   b. Load the assigned agent's .md file from agents/ folder
   c. Build a system prompt from the agent .md file content
   d. Call DeepSeek API (model: deepseek/deepseek-v4-flash) with agent prompt + task brief
   e. Save DeepSeek response to the task's `output` field
   f. Mark task status as 'Done'
   g. Create a message in `agent_messages`:
      from: [agent name from .md file]
      to: [from_agent from the task]
      message: summary of output (first 200 chars + "...")
   h. If DeepSeek API call fails: mark task as 'Blocked', log error to console

### Configuration (at top of file)
```js
const DEEPSEEK_API_KEY = process.env.DEEPSEEK_API_KEY;
const AGENTS_PATH = '/home/node/.openclaw/workspace/nodi-growth-office/agents/';
const CHECK_INTERVAL = 60000; // 60 seconds
const MODEL = 'deepseek/deepseek-v4-flash';
const DB_PATH = '/home/node/.openclaw/workspace/nodi-growth-office/code/backend/db.sqlite';
```

### Agent System Prompt Construction
Read the agent's .md file from AGENTS_PATH. The full file content becomes the system prompt. Append the task brief from the database as the user message. Call DeepSeek API.

### API Call
Use the `https` module or `fetch` (Node 22 has global fetch).
Endpoint: https://api.deepseek.com/chat/completions
Headers: Authorization: Bearer ${DEEPSEEK_API_KEY}, Content-Type: application/json
Body: { model: MODEL, messages: [{ role: "system", content: agentPrompt }, { role: "user", content: taskBrief }] }

### Database Connection
Use better-sqlite3 (already installed in backend/) or require the db module. Read directly from the SQLite database at DB_PATH.

### PM2 Setup
```
pm2 start agent-runner.js --name agent-runner
pm2 save
```

### Test
1. Create a task via POST /api/tasks with status 'Pending'
2. Wait up to 60 seconds for the runner to pick it up
3. Confirm status changes to 'In Progress' → 'Done'
4. Confirm output field is populated
5. Confirm a message was created in agent_messages

## Backend Path Reference
- Database: /home/node/.openclaw/workspace/nodi-growth-office/code/backend/db.sqlite
- better-sqlite3: /home/node/.openclaw/workspace/nodi-growth-office/code/backend/node_modules/better-sqlite3

## Output
Report to CEO with:
✅ agent-runner.js created and tested
✅ pm2 process running
✅ Task picked up, executed, and marked Done
✅ Output and message created
