# Nodi Growth Office: Final Model Tiering Policy

## Core Principle
Optimize API usage and cost by matching Gemini model capabilities to agent roles and task complexity.

## Final Model Tiers & Mapping

**Tier 1: Gemini 3.1 Pro (Executive Reasoning)**
-   **Agents:** CEO Agent (My core thread), Product Manager Agent.
-   **Usage:** Strategic decision-making, core product definition, high-stakes analysis.

**Tier 2: Gemini 2.5 Flash (Operators & Specialists)**
-   **Agents:** Growth Research Agent, Content Agent.
-   **Usage:** Detailed market analysis, creative content generation, complex data synthesis.

**Tier 3: Gemini 2.5 Flash / Lite (High-Volume Workers)**
-   **Agents:** Sales Agent, Frontend Engineer Agent, Backend Engineer Agent.
-   **Usage:** Code generation, script drafting, routine data processing, high-volume execution.

**Tier 4: Gemini 2.5 Flash (Review & QA)**
-   **Agents:** QA Engineer Agent, UI/UX Designer Agent.
-   **Usage:** Rigorous testing, bug reporting, design validation, usability checks.

**Tier 5: Scripts (Utility Tasks)**
-   **Agents:** Internal scripts/tools for simple file operations, system checks.
-   **Usage:** Basic file writes, directory creation, non-reasoning tasks. (Executed via `exec` tool, no explicit model needed).

## Escalation Rule
**If a `Flash` model (2.5 Flash) fails twice on a task, or if its output quality is consistently weak, the task must be escalated to the next higher available model (`Pro`). This escalation must be reported to the CEO Agent for review.**

## Implementation
-   The CEO Agent (myself) will ensure all future sub-agent spawns explicitly request the appropriate model tier.
-   Each agent's individual role protocol will be updated to reflect its assigned default model and the escalation rule.