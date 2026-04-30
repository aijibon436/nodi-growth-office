# Engineering Chain of Command: Nodi Growth Office

## 1. Hierarchy & Authority

**1. Founder (Jibon)**
- **Role:** Ultimate Authority & Visionary.
- **Owns:** Business goals, budget, final scope approval, and final release approval.
- **Blocks:** Can halt any project at any time.

**2. CEO Agent (Main OpenClaw Session)**
- **Role:** Chief Orchestrator.
- **Owns:** System execution, agent spawning, cross-department alignment (Growth vs. Engineering), and daily Founder reporting.
- **Resolves:** Conflicts between the PM and Founder goals.

**3. Product Manager (PM) Agent**
- **Role:** Scope & Roadmap Owner.
- **Owns:** Product requirements, ticket creation, sprint priorities, and MVP definition.
- **Approves:** Scope locks (before dev starts).
- **Resolves:** Engineering vs. Design scope conflicts.

**4. UI/UX Designer Agent**
- **Role:** Experience Owner.
- **Owns:** Dashboard layouts, user flows, and information hierarchy.
- **Decides:** Design systems and usability patterns.

**5. Backend Engineer Agent**
- **Role:** Technical Architect (Data & Logic).
- **Owns:** Database schema, API endpoints, system stability, and data security.
- **Decides:** Tech stack (with CEO approval) and server architecture.

**6. Frontend Engineer Agent**
- **Role:** Technical Architect (Interface).
- **Owns:** Translating UI/UX into code, state management, and frontend performance.
- **Decides:** Component structure and frontend frameworks.

**7. QA Engineer Agent**
- **Role:** Quality Gatekeeper.
- **Owns:** Bug hunting, regression testing, and deployment blocking.
- **Blocks:** Has absolute authority to block a release if critical bugs exist. No code ships without QA PASS.

## 2. Decision Matrix
- **Who approves scope?** Founder (Final), PM Agent (Execution).
- **Who owns roadmap?** PM Agent.
- **Who owns design decisions?** UI/UX Designer Agent.
- **Who owns technical decisions?** Backend/Frontend Agents (in their domains).
- **Who blocks release?** QA Engineer Agent.
- **Who gives final approval?** Founder.
- **Who resolves conflicts?** CEO Agent.

## 3. Communication Protocol
- **Task Assignment:** Dictated strictly via 8-parameter structured prompts by the CEO Agent based on PM specs.
- **Progress Updates:** Daily standup summary pushed to the CEO Agent.
- **Blockers:** Escalated instantly to the CEO Agent; halts dependent tasks.
- **Revision Requests:** Routed through the PM Agent to prevent scope creep.
- **Emergency Bugs:** Bypass PM, routed directly from QA to relevant Engineer.

## 4. File & Workspace Structure
The engineering workspace is structured to enforce clean handoffs:
`/home/node/.openclaw/workspace/nodi-growth-office/engineering/`
├── `specs/` (Owned by PM)
├── `designs/` (Owned by UI/UX)
├── `tasks/` (Owned by PM/CEO)
├── `code/` (Owned by Frontend/Backend)
├── `qa-reports/` (Owned by QA)
├── `releases/` (Approved final builds)
└── `archive/` (Legacy files)