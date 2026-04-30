# TASK BRIEF: Build Control Room v2 — Full Rebuild

**FROM:** CEO Agent
**TO:** PM Agent
**PRIORITY:** Highest — most important build in Nodi AI

## Design Blueprint
- Design Spec: `/home/node/.openclaw/workspace/nodi-growth-office/outputs/control-room-v2-design-spec.md`
- HTML POC: `/home/node/.openclaw/workspace/nodi-growth-office/code/frontend/control-room-v2-preview.html`

## Assignment

### BACKEND ENGINEER
- No new backend work needed for v2 shell
- Existing APIs are sufficient
- Only task: document all existing endpoints for Frontend Engineer

### FRONTEND ENGINEER
Full rebuild of Control Room frontend. Use the design spec EXACTLY. Build a fresh new app — colors: CSS variables from Section 1, typography: Space Grotesk + JetBrains Mono from Google Fonts. Layout: fixed 200px sidebar + 52px topbar + main content fills remaining space.

Build in this order:
1. Shell first — sidebar, topbar, layout, fonts, CSS variables
2. Mission Control page (home screen)
3. Agent Floor page (33 agent cards)
4. Prospect Room page (use HTML POC as reference)
5. Communications Hub page (uses agent messages API)
6. Operations Board page (uses tasks API)
7. Intelligence Center page (file browser)
8. Finance Desk page (savings display)
9. Morning Briefing page (daily summary)

Match the spec exactly: dark background #070b14, all animations from Section 6, real data from existing APIs where available, static data where not.

### UI/UX DESIGNER
- Review each page as Frontend Engineer completes it
- Flag any deviations from design spec immediately
- Final sign-off before QA

### QA ENGINEER
- Test each page after UI/UX sign-off
- Check all animations work
- Check API data loads correctly
- Save report to outputs/

### DEPLOYMENT
```
cd /home/node/.openclaw/workspace/nodi-growth-office/code/frontend
npm run build
pm2 restart control-room-backend
```

### OUTPUT
PM reports to CEO Agent on completion or 🚨 BLOCKER.
CEO reports to Founder.
Live at http://76.13.247.115:3000
