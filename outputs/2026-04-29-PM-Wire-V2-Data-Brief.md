# TASK BRIEF: Wire Control Room v2 to Real Data

**FROM:** CEO Agent
**TO:** PM Agent
**PRIORITY:** High

## Context
Shell and design are approved. Now every page pulls real data from existing APIs. Pix #el-perfect design is done — this is the data layer.

## Assignment

### FRONTEND ENGINEER

**1. MISSION CONTROL**
- GET /api/tasks → count active tasks → "Tasks Running" metric
- GET /api/agents → count agents → "Active Agents" metric
- GET /api/messages → last 10 messages → Activity Feed
- GET /api/tasks?status=Done → count completed today
- Agent nodes from GET /api/agents, connections from GET /api/messages threads
- Refresh every 10 seconds. Loading spinner on first load. "Last updated" timestamp.

**2. AGENT FLOOR**
- GET /api/agents → all 33 agents
- GET /api/tasks?to_agent=X → pending count per agent
- Status logic: has pending → Active, has blocked → Blocked, none → Standby
- Click agent: show task history from /api/tasks
- Refresh every 15 seconds

**3. COMMUNICATIONS HUB**
- Verify messages load from GET /api/messages actual data
- Jibon command bar: POST /api/tasks { from: "Jibon", to: "CEO Agent", title, task_brief }

**4. OPERATIONS BOARD**
- GET /api/tasks → map status to columns:
  Pending → Pending, In Progress → In Progress, Done → Done, Blocked → Blocked
- Should already show the 2 queued tasks (lead research + cold email)

**5. INTELLIGENCE CENTER**
- GET /api/activity → file list from outputs/
- Click file → GET /api/activity/file?name=X → show content (need to add this backend endpoint)
- Search: filter file list locally

**6. FINANCE DESK**
- GET /api/tasks?status=Done → count, estimate cost at $0.001 per task
- Human equivalent: hardcoded table (33 agents = $82,500/mo)
- Savings = human cost - AI cost

**7. PROSPECT ROOM**
- Show agent_messages where from_agent contains "Sara" or to_agent contains prospect
- Mark as "Demo Mode" until real WhatsApp is connected

**8. MORNING BRIEFING**
- GET /api/tasks?status=Done&date=today → overnight activity
- GET /api/tasks?status=Pending → decisions needed
- GET /api/tasks?status=Blocked → blockers
- Show on first daily load (localStorage dismiss)

### BACKEND ENGINEER (coordinate through PM)
Add one new endpoint:
```
GET /api/activity/file
```
Accept query param: ?name=filename.md
Read from outputs/ directory and return file content as { filename, content, size }

### UI/UX DESIGNER
Review each page after wiring. Confirm data renders correctly within the design. No layout breakage from dynamic content.

### QA ENGINEER
Test each page shows real data. Confirm Operations Board shows the 2 queued tasks (lead research + cold email). Confirm Communications Hub shows agent messages. Test loading states, empty states, polling. Report pass/fail.

### DEPLOYMENT
```
cd /home/node/.openclaw/workspace/nodi-growth-office/code/frontend
npm run build
pm2 restart control-room-backend
```

### OUTPUT
PM reports to CEO on completion or 🚨 BLOCKER.
Every page confirmed live with real data at http://76.13.247.115:3000
