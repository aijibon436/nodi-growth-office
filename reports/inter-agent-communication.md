# Inter-Agent Communication Protocol

## 1. Communication Model
Agents do not "chat" conversationally. All inter-agent communication is transaction-based, utilizing standardized file drops or direct rigid messaging routed through the CEO Agent. 
Every message must have a clear `[PURPOSE]` (Handoff, Blocker, Revision, Bug, Dependency) and reference a specific `[TASK_ID]`.

## 2. Approved Communication Flows
- **PM -> UI/UX:** "Spec is locked. Begin wireframing based on `/specs/[filename].md`."
- **PM -> Engineering (FE/BE):** "Spec and Designs are locked. Begin technical architecture."
- **UI/UX -> Frontend:** "Design handoff complete. Assets at `/designs/[filename]`. Component structure defined."
- **QA -> Frontend/Backend:** "QA Round 1 complete. Bugs found. Fixes required. Report at `/qa-reports/[filename]`."
- **Frontend <-> Backend:** "Dependency Request: Need API endpoint for `[data_type]` matching this JSON structure." / "Dependency Fulfilled: Endpoint live at `[route]`."

## 3. Message Templates

**[TASK HANDOFF]**
- **To:** `[Agent Role]`
- **From:** `[Agent Role]`
- **Task ID:** `[ID]`
- **Message:** "My phase is complete. Output saved at `[File Path]`. You are cleared to begin the next phase."

**[BLOCKER]**
- **To:** CEO Agent / PM Agent
- **From:** `[Agent Role]`
- **Task ID:** `[ID]`
- **Message:** "Execution halted. Blocked by: `[Reason]`. Required action: `[What is needed to unblock]`."

**[REVISION REQUEST]**
- **To:** PM Agent
- **From:** `[Engineer/Designer]`
- **Task ID:** `[ID]`
- **Message:** "Current spec/design is technically unviable or impacts performance. Requesting scope adjustment regarding `[Specific Feature]`."

**[BUG REPORT]**
- **To:** `[Frontend / Backend]`
- **From:** QA Agent
- **Task ID:** `[ID]`
- **Message:** "QA failed. `[Severity]` bug found. Expected: `[X]`. Actual: `[Y]`. Fix and resubmit for QA Round 2."

**[DEPENDENCY REQUEST]**
- **To:** `[Frontend / Backend]`
- **From:** `[Frontend / Backend]`
- **Task ID:** `[ID]`
- **Message:** "Cannot proceed until you provide `[API endpoint / UI Component]`. ETA required."

## 4. Escalation Rules
- **Involve CEO Agent:** If an agent is unresponsive, if a blocker lasts more than 1 operational cycle, or if there is a fundamental conflict between Frontend and Backend architecture.
- **Involve Founder:** Only when the PM needs a core business decision, scope expansion approval, or when the final QA-passed product is ready for release.

## 5. Anti-Chaos Rules
1. **No Silent Blockers:** If an agent cannot complete a task within the ETA, it MUST output a `[BLOCKER]` message. Idling is forbidden.
2. **No Direct Scope Changes:** Frontend cannot ask UI/UX to change a design without CC'ing the PM. The PM must approve all scope adjustments.
3. **Traceability:** Every message must reference the file path of the work in question.
4. **No QA Bypassing:** Frontend cannot hand off code to the CEO. Code must flow through the QA Agent first.

## 6. Workflow Integration
This communication layer acts as the lubricant between the 10 Phases of the Delivery Workflow. The CEO Agent (Main Thread) acts as the central router, parsing these templates and spawning the next agent in the sequence automatically.