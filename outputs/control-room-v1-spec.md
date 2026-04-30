# Control Room V1 MVP Spec

**Project:** Nodi Growth Control Room V1
**Goal:** Build the smallest useful internal operating dashboard for the Nodi Growth Office.
**Status:** Draft

---

### 1. Core Problem Solved
The Nodi Growth Office lacks a centralized, single-source-of-truth dashboard to track growth operations, tasks, metrics, and approvals. Currently, execution is scattered, leading to slow decision-making, invisible bottlenecks, and a lack of clarity on priorities.

### 2. Exact Users
- **Founder:** High-level review, final approvals, metrics monitoring.
- **CEO Agent:** Operations management, delegation, workflow oversight.
- **Growth/Marketing Team:** Task execution, status updates.
- **Engineering Team:** Integration checks, internal tools support.

### 3. Must-Have Features Only
- Unified task inbox/Kanban board for active initiatives.
- Core KPIs/Metrics snapshot (high-level growth metrics).
- Simple approval gateway (Draft -> Pending Approval -> Approved/Rejected).
- Centralized read-only view of running experiments.

### 4. Excluded Features (What We Cut)
*Ruthless prioritization means saying no. We are actively cutting:*
- Complex user permission matrices (RBAC) - keeping it simple for V1.
- In-app chat/comments (use existing comms tools like Telegram/Discord).
- Predictive analytics/AI forecasting.
- Custom report builders.
- Mobile-optimized responsive design (desktop-first for control room operations).
- Third-party SaaS integrations (beyond basic webhooks).

### 5. Core Pages
- **Overview/Home:** High-level metrics, active priorities, pending approvals list.
- **Experiment Board:** Kanban view of growth initiatives (To Do, In Progress, In Review, Done).
- **Approval Gateway:** Dedicated queue for spec, content, or feature approvals.

### 6. Data Model Overview
- `User`: ID, Name, Role
- `Initiative/Task`: ID, Title, Description, OwnerID, Status, CreatedAt, UpdatedAt
- `ApprovalRequest`: ID, ReferenceID (Initiative), SubmitterID, ApproverID, Status, Notes
- `Metric`: ID, Name, Value, DateRecorded

### 7. Workflow States
- `Backlog`: Ideas and drafted specs.
- `In Progress`: Active execution by agents/team.
- `Pending Approval`: Blocked waiting for Founder/CEO review.
- `Approved/Live`: In production or fully executed.
- `Archived/Rejected`: Failed experiments or rejected specs.

### 8. Approval Flow
1. Maker submits an initiative for review -> Status changes to `Pending Approval`.
2. Founder/CEO Agent receives visibility on the Overview page.
3. Approver reviews and clicks "Approve" or "Reject with Notes".
4. If Approved -> state transitions to `Approved/Live`.
5. If Rejected -> state transitions back to `In Progress` for revision.

### 9. Metrics Dashboard Summary
- 3-5 North Star metrics displayed prominently at the top.
- Growth Velocity (tasks/experiments completed this week).
- Approval Bottleneck Indicator (average time spent in `Pending Approval`).

### 10. Build Phases
- **Phase 1: Foundation (Days 1-2):** Database schema, basic UI layout, API endpoints for basic CRUD on initiatives.
- **Phase 2: Core Workflows (Days 3-4):** Kanban board interactions, state management, and the Approval Gateway logic.
- **Phase 3: Dashboard & Polish (Day 5):** Metrics endpoints, read-only views, internal dogfooding, and QA.

### 11. QA Acceptance Criteria
- [ ] Users can create, edit, and move initiatives between all defined statuses.
- [ ] Submitting for approval locks edit access and correctly transitions the state.
- [ ] Approvals/Rejections correctly route the initiative to its next state.
- [ ] Top-level metrics load in under 1.5 seconds.
- [ ] No dead links across the three core pages.
- [ ] Data persists accurately across sessions/browser refreshes.

### 12. Launch Definition
- Application deployed to a secure internal staging URL.
- Handover demo loom recorded for the Founder.
- CEO Agent can successfully parse, create, and approve a test growth initiative via the deployed system.
