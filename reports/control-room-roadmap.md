# Control Room Roadmap — Nodi AI

## Current Status (2026-04-29)
Control Room v2 live at http://76.13.247.115:3000
All 8 pages wired to real data.
Agent Runner processing tasks autonomously every 60s.

## Week 1 — Intelligence Layer
1. Activity log system
   - agent_activity_log table
   - Agent Runner writes log at every step
   - Mission Control live ticker (polls every 3s)
   - Color coded: cyan=started, green=done, red=blocked, purple=message

2. Pipeline tracker (new page)
   - Prospect cards moving through stages
   - Cold → Contacted → Replied → Demo → Paying
   - Last action, who contacted, when, reply status

3. Real token cost logging
   - Agent Runner logs actual tokens per task
   - Finance Desk shows real cost per lead and per reply

## Week 2 — Control Layer
4. Response monitor
   - When prospect replies — appears in Control Room immediately
   - Override or let agent handle

5. Task creation from Control Room
   - Jibon creates tasks directly from dashboard
   - No Telegram needed for task assignment

6. Agent detail log panel
   - Agent Floor: each card shows last 3 actions
   - Click agent: full activity history in slide panel

## Week 3 — Automation Layer
7. Revenue forecast panel
   - Active prospects × close rate = expected MRR
   - Updates as prospects move through pipeline

8. Morning briefing auto-sent to Telegram at 8am
   - Overnight activity summary
   - Pending approvals
   - Top priority for today

9. Agent Runner Phase 2 — Workflow Engine
   - Chained workflows
   - Auto-trigger next agent on completion
   - Revision loops
   - Strict vs fast track per workflow type

## Week 4 — Autonomous Company
10. Agent Runner Phase 3 — Telegram Loop
    - Human approval via Telegram reply
    - Jibon approves or revises from phone
    - Workflow continues automatically

11. Sprint planning simulation
    - PM runs capacity check with all agents
    - Auto-generates sprint plan
    - CEO reviews, Jibon approves
    - Build begins without human coordination

12. Win/Loss intelligence
    - Every closed or lost deal analyzed
    - Patterns extracted weekly
    - Sara gets smarter from real conversations

## The Vision
By end of Week 4:
- 33 agents working autonomously
- Jibon only approves final outputs
- Every decision backed by real data
- Control Room is the single source of truth
- Morning briefing sent to Telegram every day
- Revenue pipeline fully visible
- Real cost vs human savings tracked live
