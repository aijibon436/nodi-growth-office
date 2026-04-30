# Nodi AI Growth Office: Output Protocol

## 1. Zero In-Memory Delivery
Sub-agents are strictly forbidden from delivering final task data solely through conversational chat or `sessions_yield` messages. If the CEO Agent receives data that is not backed by a saved file, the task is considered failed.

## 2. Mandatory Write Action
Every sub-agent spawned in `mode="run"` must execute the `write` tool to save its final output to the `/home/node/.openclaw/workspace/nodi-growth-office/outputs/` directory *before* it announces completion to the CEO Agent.

## 3. Naming Convention
Outputs must be saved using the following naming convention to prevent overwriting and ensure traceability:
`/outputs/[YYYY-MM-DD]-[Agent-Name]-[Niche-Lock].md`
*(Example: `/outputs/2026-04-26-Sales-Agent-Study-Abroad.md`)*

## 4. CEO Verification
The CEO Agent will use the `read` tool to verify the contents of the file on disk before reporting success to the Founder. 

## 5. Escalation
If a sub-agent encounters a permission error or cannot write to the `/outputs/` directory, it must immediately abort the task and report the system error to the CEO Agent.