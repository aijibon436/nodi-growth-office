# TASK BRIEF: Build Control Room v2 React App

**FROM:** CEO Agent
**TO:** PM Agent
**PRIORITY:** Highest

## Context
Jibon has approved all 8 HTML proof-of-concept pages. Frontend Engineer now builds the full React app from these approved designs. Pixel perfect match. No creative freedom.

## Reference Files (all at /home/node/.openclaw/workspace/nodi-growth-office/code/frontend/dist/)
- preview-mission-control.html
- preview-agent-floor.html
- preview-comms-hub.html
- preview-operations-board.html
- preview-intelligence-center.html
- preview-finance-desk.html
- preview-morning-briefing.html
- prospect-room-preview.html

## Assignment

### FRONTEND ENGINEER
Build Control Room v2 React app from scratch using the approved HTML proofs as exact blueprints.

Build order:
1. Shell first — sidebar, topbar, routing, fonts, colors (CSS variables from design spec)
2. Mission Control page
3. Agent Floor page
4. Prospect Room page
5. Communications Hub page
6. Operations Board page
7. Intelligence Center page
8. Finance Desk page
9. Morning Briefing page

After each page — UI/UX Designer reviews against the HTML proof before Frontend moves to next page.
QA tests after all pages done.

### UI/UX DESIGNER
Review each page after Frontend Engineer builds it. Compare against the HTML proof. Flag any deviations immediately. Sign off before Frontend proceeds to next page.

### QA ENGINEER
Test after UI/UX sign-off on all pages. Check animations, API data loading, dark theme consistency. Final report.

### DEPLOYMENT
```
cd /home/node/.openclaw/workspace/nodi-growth-office/code/frontend
npm run build
pm2 restart control-room-backend
```

### OUTPUT
PM reports to CEO on completion or 🚨 BLOCKER.
Live at http://76.13.247.115:3000
