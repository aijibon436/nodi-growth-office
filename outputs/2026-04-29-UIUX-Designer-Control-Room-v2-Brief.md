# TASK BRIEF: Control Room v2 Design Spec

**Assigned To:** UI/UX Designer Agent
**Priority:** Critical — highest design priority for Nodi AI
**Deadline:** Complete and save to outputs/ before reporting back

## Deliverables (save to outputs/control-room-v2-design-spec.md)

1. Complete color system and typography spec
2. Component library (12 components, all states)
3. Layout wireframe for all 8 sections
4. Animation spec document (7 animations with keyframes)
5. One fully designed section as HTML proof of concept (Prospect Room)

## Product Context
Nodi AI Control Room v2 is a real-time AI company headquarters. 33 agents work 24/7. Founder Jibon monitors, commands, and intervenes. Everything is live. The feel is sci-fi enterprise ops center — SpaceX mission control meets Bloomberg terminal. Dark, precise, alive, powerful. Not generic SaaS.

## Full Design Spec

### 8 Sections to Design
1. MISSION CONTROL — Home screen with live agent network graph, hero metrics, activity feed
2. PROSPECT ROOM — Real customer conversations with AI override capability
3. AGENT FLOOR — All 33 agents as workstation cards in grid
4. COMMUNICATIONS HUB — Agent-to-agent conversations like Slack
5. OPERATIONS BOARD — Full task management with drag columns
6. INTELLIGENCE CENTER — File browser for all research and outputs
7. FINANCE DESK — Cost tracking vs human equivalent salaries
8. MORNING BRIEFING — Auto-generated daily summary

### Color System
- Background layers: #070b14 (base), #0d1526 (surface), #111d35 (raised)
- Borders: #1e2d4a (0.5px), hover: #2a3f63
- Accents (encode meaning): Cyan #00d4ff (CEO/actions), Teal #0f9e75 (success), Purple #7c3aed (commanders), Amber #f59e0b (warnings), Red #ef4444 (blockers), Gold #f0b429 (Jibon), Blue #3b82f6 (engineering)
- Text: #e2e8f0 (primary), #94a3b8 (secondary), #475569 (muted), #334155 (disabled)

### Typography
- Primary: Space Grotesk (Google Fonts), 500 weight headings, 400 body only
- Monospace: JetBrains Mono (for logs/terminal)
- No 600 or 700 weight. Sentence case. 10px tracking on section labels only.

### 12 Components to Design
1. Agent card (active / standby / blocked states)
2. Prospect conversation item
3. Message bubble (Sara / prospect / Jibon variants)
4. Task card (5 states)
5. Metric hero card
6. Status badge (all variants)
7. Command input bar
8. File item (intelligence center)
9. Finance comparison row
10. Morning briefing card
11. Network graph node (commander / executor / active)
12. Override mode indicator

### 7 Animations
1. Agent network breathing glow (3s ease-in-out)
2. Active connection moving dot (2s linear)
3. New message slide-in (180ms)
4. Metric count-up (600ms)
5. Status color crossfade (300ms)
6. Page transitions (200ms)
7. Blocked agent red pulse (1.5s loop)
Plus: Override gold glow (400ms), Morning briefing staggered reveal (80ms each)

### Layout
- Fixed left sidebar: 200px
- Top bar: 52px
- Right panels: slide in, 360px
- Single page app, no reloads

### Constraints
- NO gradients on backgrounds
- NO heavy box shadows
- NO blur effects on main UI (modals only)
- YES subtle inner glow using box-shadow
- YES glassmorphism on modal overlays only

## Output Format
Save to: /home/node/.openclaw/workspace/nodi-growth-office/outputs/control-room-v2-design-spec.md

Include:
- Full color tokens as CSS variables
- Typography scale
- Component HTML/CSS for each of the 12 components
- Animation keyframes for all 7+ animations
- Layout CSS for main shell
- One fully designed section as HTML proof of concept (Prospect Room)

Quality over speed. This is the most important design work in Nodi AI right now. Make it look like a $50,000 product.
