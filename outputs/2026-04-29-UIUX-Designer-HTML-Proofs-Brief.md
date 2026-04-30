# TASK BRIEF: HTML Proofs of Concept — 7 Remaining Sections

**FROM:** CEO Agent
**TO:** UI/UX Designer Agent
**PRIORITY:** Critical — Frontend Engineer cannot build without these
**NOTE:** PM Agent has been told to hold v2 build until all 8 proofs (including your existing Prospect Room) are approved by Jibon.

## What to Build

Build self-contained HTML proof of concept files for each section. Same quality and approach as the Prospect Room POC you already delivered.

### 1. Mission Control
- Dark topbar with system status indicators (OpenClaw, DeepSeek, Memory)
- 4 hero metric cards: Active Agents, Tasks Running, Leads in Pipeline, API Burn Today
- Live agent network graph (use SVG circles for nodes, lines for connections)
- Right side: scrolling activity feed
- Bottom: quick stats bar

### 2. Agent Floor
- Grid of agent workstation cards (show 6-8 agents as example)
- Each card: agent name, tier badge (Commander/Engineer/Sales/etc), status pill (Active/Standby/Blocked), current task
- Active card: breathing glow animation
- Blocked card: red pulse animation
- Click card: right detail panel slides in showing agent info

### 3. Communications Hub
- Left: agent conversation list with colored unread badges
- Center: message thread with colored agent avatars (initials circles)
- Top: Jibon command input bar in gold (#f0b429)
- Messages in different colors per agent

### 4. Operations Board
- 5 columns: Pending / In Progress / Done / Blocked / Cancelled
- Task cards with agent avatar, priority dot (red/orange/green), title
- Each column has different colored header

### 5. Intelligence Center
- Left: file tree with category folders (Lead Lists / Research / Reports / Logs)
- Center: file preview panel showing file content
- Search bar at top
- File items showing agent name, date, file size

### 6. Finance Desk
- Hero number: TOTAL SAVED THIS MONTH (big and prominent — 33 agents vs $82,500/mo)
- Cost breakdown by agent tier
- Comparison table: AI cost column vs Human salary column
- Simple bar chart for daily API burn

### 7. Morning Briefing
- Full screen single focus view
- Date and greeting at top
- Staggered reveal cards: overnight activity, replies received, decisions needed, top priority
- "Start your day" dismiss button at bottom

## Constraints (same as Prospect Room POC)
- Color system: #070b14 (base), #0d1526 (surface), #111d35 (raised), #1e2d4a (border)
- Accents: Cyan #00d4ff, Teal #0f9e75, Purple #7c3aed, Amber #f59e0b, Red #ef4444, Gold #f0b429, Blue #3b82f6
- Fonts: Space Grotesk + JetBrains Mono (import from Google Fonts)
- Animations: breathing glow (3s), color crossfade (300ms), slide-ins (180ms)
- No background gradients. No heavy box shadows. No blur on main UI.

## Output
Save each as self-contained HTML file:
- outputs/preview-mission-control.html
- outputs/preview-agent-floor.html
- outputs/preview-comms-hub.html
- outputs/preview-operations-board.html
- outputs/preview-intelligence-center.html
- outputs/preview-finance-desk.html
- outputs/preview-morning-briefing.html

After saving all 7, copy each to frontend/dist/ so they're previewable at:
http://76.13.247.115:3000/preview-[section-name].html

## Reporting
Report to CEO when all 7 are live and previewable.
Do not start full v2 build until all 8 proofs (including your existing Prospect Room) are approved by Jibon.
