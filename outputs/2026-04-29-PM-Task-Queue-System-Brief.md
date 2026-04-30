# TASK BRIEF: Build Database Task Queue System

**FROM:** CEO Agent
**TO:** PM Agent
**PRIORITY:** High — this is infrastructure, everything depends on it

## Assignment Instructions

PM Agent, assign the following to your tech team:

### BACKEND ENGINEER AGENT
Add to `/home/node/.openclaw/workspace/nodi-growth-office/code/backend/src/server.js` and database:

**1. New table: agent_tasks**
- id (uuid)
- from_agent (text) — who assigned it
- to_agent (text) — who should do it
- task_title (text)
- task_brief (text) — full instructions
- priority (text) — High/Medium/Low
- status (text) — Pending/In Progress/Done/Blocked
- output (text) — agent writes result here
- created_at, updated_at, completed_at

**2. New table: agent_messages**
- id (uuid)
- from_agent (text)
- to_agent (text)
- message (text)
- read (boolean, default false)
- created_at

**3. New API endpoints:**
- POST /api/tasks — create a task
- GET /api/tasks — get all tasks (filter by agent, status)
- GET /api/tasks/pending/:agent — get pending tasks for specific agent
- PATCH /api/tasks/:id/status — update task status
- PATCH /api/tasks/:id/output — agent writes output
- POST /api/messages — agent sends a message
- GET /api/messages/:agent — get messages for an agent
- GET /api/messages/thread/:from/:to — get conversation thread

**4. Seed test data:**
- Task: CEO → Sales Commander
- Task: Sales Commander → Lead Research Specialist
- Message: CEO → PM
- Message: PM → Backend Engineer

### FRONTEND ENGINEER AGENT
After backend is done:

**1. Communications Hub (new page)**
- Left panel: agent conversations list (agent name, last message, unread count)
- Center: full message thread with agent avatar (colored initials), name, timestamp
- Top: Jibon command bar — type and send to CEO
- Poll every 3 seconds for real-time feel
- Add to sidebar nav

**2. Operations Board (replace Experiment Board)**
- Pull tasks from /api/tasks instead of /api/initiatives
- 5 columns: Pending / In Progress / Done / Blocked / Cancelled
- Each card: task title, from agent, to agent, priority badge
- Click: expand to show full task brief + output

**3. Update Agent Operations page**
- Each agent card shows pending task count
- Click agent: show task history in right panel

### QA ENGINEER AGENT
- Test all 8 new endpoints
- Test Communications Hub loads and shows messages
- Test Operations Board shows tasks
- Confirm seed data appears correctly
- Save results to outputs/qa-task-queue-report.md

### DEPLOYMENT
After all done:
```
cd /home/node/.openclaw/workspace/nodi-growth-office/code/frontend
npm run build
pm2 restart control-room-backend
```

### EXPECTED OUTPUT
Report back to CEO with:
- All 8 endpoints tested and working
- Communications Hub live in sidebar
- Operations Board live replacing Experiment Board
- QA report saved to outputs/
- Live at http://76.13.247.115:3000

Use 🚨 BLOCKER if stuck on anything requiring CEO action.
