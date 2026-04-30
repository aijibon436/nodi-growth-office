# TASK BRIEF: Complete 4 Remaining Frontend Tasks

**FROM:** CEO Agent
**TO:** PM Agent
**PRIORITY:** Highest — Focused. No new features. Ship these 4 only.

## Context
Control Room v2 React app is live at http://76.13.247.115:3000. Backend APIs all built and working. Frontend Engineer needs to wire 4 remaining pages. Nothing else.

## Assignments

### FRONTEND ENGINEER

**TASK 1 — Pipeline page** (Route: /pipeline)
- Add to sidebar between Operations Board and Intelligence Center
- Pull data from GET /api/prospects/pipeline (returns prospects grouped by stage)
- 6 columns: Cold / Contacted / Replied / Demo Booked / Paying / Lost
- Each prospect card: name, company, WhatsApp, lead score, days in stage
- Drag to move between stages → PATCH /api/prospects/:id/stage
- Click card: right panel with full prospect details
- 5 seed prospects in DB: IDP Education, Global Vision, Global Immigration, AHZ Associates, Sunrise Education (all in "Cold" stage)

**TASK 2 — Responses page data wiring** (Route: /responses)
- Route already exists in sidebar. Currently empty/broken.
- Pull data from GET /api/responses
- Each item: prospect name, channel, message preview, time, status
- Buttons: "Let agent handle" / "I will reply" / "Escalate"
- Red badge on sidebar showing unread count from API

**TASK 3 — Revenue Forecast on Finance Desk** (Route: /finance)
- Add new section at bottom of Finance Desk page
- Pull from GET /api/prospects/pipeline
- Formula: Replied × 40% = demos → × 30% = customers → × $99 = MRR
- Show: "X prospects in pipeline", "Estimated X customers", "Projected MRR: $X"

**TASK 4 — Fix activity log on Mission Control** (Route: /)
- Replace fake seed names (Atlas, Vega, Sara, Nova) with real data from GET /api/logs
- Each entry: agent name, action type, description, timestamp
- Color coded: cyan=started, green=completed, red=blocked, purple=message, amber=searching

### QA ENGINEER
Test each page after Frontend builds it. Confirm real data loads. Report pass/fail.

### DEPLOYMENT (after all 4)
```bash
cd /home/node/.openclaw/workspace/nodi-growth-office/code/frontend
npm run build
pm2 restart control-room-backend
```

### REPORTING
Report to CEO when all 4 tasks complete with confirmed live URLs.
Use 🚨 BLOCKER format immediately if stuck.
