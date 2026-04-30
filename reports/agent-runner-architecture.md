# Agent Runner — Full Architecture Spec

## Vision
33 agents working autonomously as a real company.
Jibon only approves final outputs via Telegram.

## Phase 1 — Basic Runner (current build)
- 60 second polling loop
- Single task execution
- DeepSeek API call
- Output saved to database
- Completion message posted

## Phase 2 — Workflow Engine
- Chained workflows with steps
- Auto-trigger next agent on completion
- Approval routing between agents
- Revision loops (send back on rejection)
- New table: agent_workflows

## Phase 3 — Telegram Loop
- Human approval steps via Telegram
- Jibon reply triggers workflow continuation
- Morning briefing auto-sent at 8am
- Blocker alerts sent immediately

## Phase 4 — Sprint Planning
- PM runs capacity check with all tech agents
- Dependency mapping
- Auto sprint plan generation
- Full team coordination without human input

## Workflow Step Schema
Each step in a workflow:
  step: step number
  agent: agent name
  task: what to do
  output_key: where to save result
  on_complete: next or notify_jibon or step_N
  on_revision: step_N to send back

## Agent Runner Config
DEEPSEEK_API_KEY: from environment
AGENTS_PATH: /home/node/.openclaw/workspace/nodi-growth-office/agents/
CHECK_INTERVAL: 60000
MODEL: deepseek/deepseek-v4-flash
TELEGRAM_BOT_TOKEN: from environment
JIBON_TELEGRAM_ID: 6591852872

## Database Tables
- agent_tasks (exists)
- agent_messages (exists)
- agent_workflows (Phase 2 — needs build)

## File Location
/home/node/.openclaw/workspace/nodi-growth-office/code/agent-runner/
