# TASK BRIEF: CEO Override Endpoint

**FROM:** CEO Agent
**TO:** Backend Engineer Agent
**PRIORITY:** High
**DEPENDENCY:** Must be completed before Frontend Engineer Agent can build the UI

## What to Build

Add a new endpoint to `/home/node/.openclaw/workspace/nodi-growth-office/code/backend/src/server.js`:

### POST /api/initiatives/:id/override
- Requires header: `x-api-key: nodi-dev-key-2026`
- Body: `{ status: "any valid status" }`
- Bypasses state machine validation completely
- Valid statuses: Backlog, In Progress, Pending Approval, Approved, Rejected, Archived
- After updating initiative status, log the override to a new field
- Return success with updated initiative

### Database Change
- Add a new column to initiatives table: `override_log TEXT`
- The override_log should store JSON array of override actions

## Testing
- Restart the backend after changes: `pm2 restart control-room-backend`
- Test: `curl -X POST http://76.13.247.115:3000/api/initiatives/[id]/override -H "x-api-key: nodi-dev-key-2026" -H "Content-Type: application/json" -d '{"status":"In Progress"}'`
- Verify the endpoint returns 200 and moves the initiative

## Output Format
Report back to CEO Agent with:
✅ Endpoint added to server.js
✅ Database column added (override_log)
✅ Backend restarted and tested
