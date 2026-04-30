# TASK BRIEF: Weeks 1-3 — Full Feature Build

**FROM:** CEO Agent
**TO:** PM Agent
**PRIORITY:** Highest — 8 tasks across 3 weeks of work

## Assignment — Manage All Parallel Work

PM assigns to your team:

### BACKEND ENGINEER — Tasks A(backend) + B + C(backend) + E(backend) + G + H

**TASK A (backend) — Prospect table + endpoints**
- New table: prospects (id, name, company, channel, phone, lead_score, stage, status, last_contacted, created_at)
- Endpoints:
  POST /api/prospects — add prospect
  GET /api/prospects — list all
  GET /api/prospects/stage/:stage — filter by stage
  PATCH /api/prospects/:id — update prospect
  POST /api/prospects/:id/assign — assign to agent

**TASK B — AI override + reply endpoints**
- POST /api/prospects/:id/reply — Sara sends AI reply
- PATCH /api/prospects/:id/override — toggle override mode
- POST /api/prospects/:id/human-reply — Jibon types and sends

**TASK C (backend) — Response tracking endpoints**
- New table: prospect_responses (id, prospect_id, message, direction, channel, created_at, handled, sent_by_ai)
- POST /api/responses — log response
- GET /api/responses — get all
- PATCH /api/responses/:id/seen — mark seen
- POST /api/responses/:id/handle — mark handled
- POST /api/responses/:id/escalate — escalate to Jibon

**TASK E (backend) — Pipeline endpoint**
- GET /api/prospects/pipeline — return stage counts

**TASK G — Morning Briefing Auto-Send**
- In agent-runner.js: check time on every cycle
- If 8:00 AM UTC and not sent today:
  - Query tasks done overnight, pending, blocked
  - Query new prospects, responses
  - Build briefing message
  - Send via Telegram Bot API to Jibon
  - Bot token: 8615063208:AAFuHYHCeZ-qdIlyrgoGTGfsoq3lu7CXu7g
  - Chat ID: 6591852872
  - Log to agent_activity_log
  - Store timestamp to prevent duplicate sends

**TASK H — Approval Workflow via Telegram**
- New table: approval_requests_v2
- requestJibonApproval() function — sends Telegram with Approve/Reject inline buttons
- POST /api/telegram/webhook — receives callback, processes approve/reject
- Register webhook with Telegram API
- Test with real approval request

### FRONTEND ENGINEER — Tasks A(frontend) + C(frontend) + D + E(frontend) + F

**TASK A (frontend) — Prospect Room UI**
- Update Prospect Room with real data from /api/prospects
- Left: prospect list with name, channel icon, last message, lead score, stage badge
- Center: full conversation thread. Sara replies in teal, prospect in white, Jibon in gold
- AI badge on Sara's messages
- Override toggle button (gold) — switches to Jibon input
- Right: prospect intelligence card (name, company, source, lead score, summary, recommended action)

**TASK C (frontend) — Responses page**
- New /responses page added to sidebar with red unread badge
- List of prospect replies: name, channel icon, message preview, time
- New/unread = red background, seen = normal
- Click opens full message with options: "Let Sara handle", "I will reply", "Escalate"
- Badge polls every 10s

**TASK D — Prospect Room completion**
- Wire prospect data to the existing Prospect Room HTML proof
- Conversation flow works end-to-end
- Override mode works: pauses Sara, shows Jibon input
- "Resume AI" button hands back to Sara

**TASK E (frontend) — Pipeline endpoint integration**
- Frontend reads GET /api/prospects/pipeline for stage data

**TASK F — Revenue Forecast Panel**
- Add to Finance Desk page below existing content
- Formula: Replied prospects × 40% = expected demos → × 30% = expected customers → × $99 = MRR
- Show: "X prospects in pipeline", "Estimated X customers", "Projected MRR: $X"
- Updates automatically as pipeline changes

### QA ENGINEER
Tests every task before marking complete.
Saves report to outputs/qa-week1-2-3-report.md

### DEPLOYMENT (after EACH task)
```
cd /home/node/.openclaw/workspace/nodi-growth-office/code/frontend && npm run build
pm2 restart control-room-backend
pm2 restart agent-runner
pm2 save
```

### REPORTING
Report to CEO on EACH task completion.
Do not batch — report each task as it completes.
CEO reports each completion to Jibon on Telegram.
