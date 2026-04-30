# Model Routing Master Plan — Updated 2026-04-29

## Provider
DeepSeek only. Gemini removed.

## Model Tiers

### Tier A — Executive (deepseek/deepseek-v4-pro)
Use for: Strategic decisions, complex analysis, multi-step planning
Agents: CEO, CGO, CSO
Cost: High — use only when needed

### Tier B — Operations (deepseek/deepseek-v4-flash)
Use for: Day-to-day execution, engineering, management
Agents: PM, Commanders, Engineers, QA, UI/UX

### Tier C — Revenue (deepseek/deepseek-v4-flash)
Use for: Outreach, sales, lead qualification
Agents: SDR, Setter, Closer, Objection Handler, Cold Email, LinkedIn, WhatsApp, Facebook Outreach

### Tier D — Research (deepseek/deepseek-v4-flash)
Use for: Lead research, signal detection, enrichment
Agents: Lead Research, Intent Signal Hunter, Contact Enrichment, Proposal, Partnership

### Tier E — Swarm (deepseek/deepseek-chat)
Use for: High volume, low complexity, bulk review
Agents: Brand Voice, Humanization, Content Repurposing, Data Cleanup, Monitoring, KPI Auditor, Resource Controller

## Escalation Rule
If any agent produces low quality output or hits a complex decision:
Escalate one tier up. CEO decides if Tier A is needed.

## Default
All sessions start on deepseek/deepseek-v4-flash.
CEO switches to deepseek/deepseek-v4-pro only for complex strategic work.
CEO uses deepseek/deepseek-chat for bulk/swarm tasks only.
