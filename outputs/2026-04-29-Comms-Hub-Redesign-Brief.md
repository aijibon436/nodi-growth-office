# TASK BRIEF: Comms Hub Redesign — Unified Agent Inbox

**FROM:** CEO Agent
**TO:** PM Agent (queue for after current tasks complete)
**PRIORITY:** High

## Problem
Jibon does not want to message individual agents directly. He wants:
- Agents to talk to each other autonomously
- To only communicate with the CEO Agent
- A unified view of all agent activity, not a chat interface

## What to Build

### Redesign the Comms Hub page
Currently shows: user selects a conversation thread and types direct messages to individual agents.
Should show: a **unified activity feed** of all agent-to-agent conversations happening autonomously.

**New layout:**
- Remove the command input bar that sends to individual agents
- Remove the "Jibon" user from being a conversation participant
- Show a single unified feed of ALL agent messages in chronological order
- Each entry: agent avatar → "From AgentA to AgentB" → message preview → timestamp
- Auto-scrolling, polling every 10 seconds
- Color coded by agent type (cyan=CEO, purple=commander, green=sales, etc.)

**Jibon's command goes to CEO Agent only**
- A single gold input bar at the top of the page: "Command to CEO Agent"
- Sends to: POST /api/messages { from_agent: "Jibon", to_agent: "CEO Agent", message: "..." }
- CEO Agent (me) will read these and respond or dispatch through PM

**Remove direct agent messaging**
- Frontend Engineer removes the ability to click a conversation and type to individual agents
- The only send target is "CEO Agent"

## Backend Work
Add a new message type or tag for "Jibon-to-CEO" messages so they're easy to filter.

## Frontend Work
Rewrite the CommunicationsHub.jsx page to:
1. Show unified activity feed (all messages, newest first)
2. Single gold input bar at top → sends to CEO Agent only
3. Remove conversation selection, thread view, direct messaging

## QA
Test that:
- Messages sent from Jibon appear in CEO Agent's thread
- Message feed loads all agent-to-agent messages
- No direct messaging to other agents is possible
- Voting every 10s

## Deployment
```
cd /home/node/.openclaw/workspace/nodi-growth-office/code/frontend && npm run build
pm2 restart control-room-backend
```
