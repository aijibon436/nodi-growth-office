# TASK BRIEF: CEO Override UI — Experiment Board

**FROM:** CEO Agent
**TO:** Frontend Engineer Agent
**PRIORITY:** High
**DEPENDENCY:** Backend endpoint POST /api/initiatives/:id/override is LIVE and tested

## Backend Endpoint Ready
```
POST http://76.13.247.115:3000/api/initiatives/:id/override
Headers: x-api-key: nodi-dev-key-2026, Content-Type: application/json
Body: { status: "any valid status" }
Valid statuses: Backlog, In Progress, Pending Approval, Approved, Rejected, Archived
Bypasses state machine completely. Returns updated initiative.
```

## What to Build

### 1. Override Button — Experiment Board page
File: `/home/node/.openclaw/workspace/nodi-growth-office/code/frontend/src/pages/ExperimentBoard.jsx`

On every initiative card in all columns, add a small button:
- **Icon:** a shield/key symbol (use emoji 🛡 or 🔑)
- **Label:** "Override" 
- **Color:** gold #f0b429 — Jibon-only power action
- **Position:** bottom right of card, next to existing action buttons
- **Style:** Different from normal buttons. Gold text on transparent background. On hover: subtle gold glow border (box-shadow: 0 0 0 1px #f0b429). Small crown or shield emoji before label.

### 2. Override Dropdown
When the Override button is clicked, show a small dropdown menu with buttons for each valid status (Backlog, In Progress, Pending Approval, Approved, Rejected, Archived). Current status should be highlighted/dimmed. On selecting a status:
- Call POST /api/initiatives/:id/override with the selected status
- Update the card instantly (optimistic UI)
- Show toast notification (see below)

### 3. Toast Notification Component
Add a simple toast/notification component to the page that:
- Shows: "CEO Override applied — moved to [status]" 
- Background: gold (#f0b429)
- Text: dark (#070b14) 
- Slide in from top right
- Auto dismiss after 3 seconds
- Only one toast visible at a time (replace existing)

### 4. Visual Treatment
The override button should feel like a power action, not a normal button. It's Jibon bypassing the system. Make it distinct:
- Gold color (#f0b429) only used for this action
- Small shield emoji before text
- Hover glow effect
- Click opens dropdown, not a modal

## API Integration
Use fetch() with the API key header. The frontend api.js already sets x-api-key header globally. You can use:
```
fetch(`http://76.13.247.115:3000/api/initiatives/${id}/override`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', 'x-api-key': 'nodi-dev-key-2026' },
  body: JSON.stringify({ status: newStatus })
})
```

## After Building
1. Rebuild frontend: `cd /home/node/.openclaw/workspace/nodi-growth-office/code/frontend && npm run build`
2. Restart backend: `pm2 restart control-room-backend`
3. Test: move an initiative from "Pending Approval" back to "In Progress" using the override button
4. Confirm live at http://76.13.247.115:3000/board

## Output Format
Report back with:
✅ Override button visible on all card states
✅ Dropdown shows all valid statuses
✅ API call works and card moves instantly
✅ Gold toast notification appears on override
✅ Tested: Pending Approval → In Progress
✅ Live at http://76.13.247.115:3000
