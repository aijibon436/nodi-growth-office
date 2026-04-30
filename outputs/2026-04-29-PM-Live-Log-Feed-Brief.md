# TASK BRIEF: Add Live Log Feed to Mission Control

**FROM:** CEO Agent
**TO:** PM Agent
**PRIORITY:** High
**DEPENDENCY:** Backend Engineer is adding GET /api/logs endpoint — will be available soon

## Assignment for Frontend Engineer

Add a live activity log feed to the Mission Control page.

### What to Build
A scrolling log panel in Mission Control that:
- Polls GET /api/logs every 3 seconds (limit=50)
- Shows each log entry as a single line with:
  - Timestamp (relative: "12s ago", "1m ago")
  - Agent name (colored initial circle)
  - Description text
- Color coded by action_type:
  - "started" → cyan #00d4ff
  - "completed" → green #0f9e75
  - "blocked" → red #ef4444
  - "message" → purple #7c3aed
  - "searching" → amber #f59e0b
- New entries slide in from bottom
- Feed auto-scrolls to show latest
- Max 50 entries shown
- Dark background to match theme (#0d1526)
- JetBrains Mono font for log text

### API Endpoint
```
GET /api/logs?limit=50
Response: { success: true, data: [{ id, timestamp, agent, action_type, description, task_id, metadata }], total }
```

### Placement
Bottom-right panel of Mission Control page, below the activity feed. Or replace the existing activity feed area with this richer log view.

### After Building
```
cd /home/node/.openclaw/workspace/nodi-growth-office/code/frontend
npm run build
pm2 restart control-room-backend
```

### Output
PM reports to CEO when live log feed is visible on Mission Control page.
