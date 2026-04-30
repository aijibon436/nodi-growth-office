# Engineering Delivery Workflow: Nodi Growth Office

## 1. End-to-End Delivery Pipeline
*Every feature must pass these 10 phases. No skipping.*

**Phase 1: Request & Intake**
- **Owner:** Founder / CEO Agent
- **Input:** Raw idea or business need.
- **Gate:** PM accepts the idea into the backlog.

**Phase 2: Scope & Spec (The Lock)**
- **Owner:** PM Agent
- **Output:** Written `Product Spec` + `Acceptance Criteria`.
- **Gate:** Founder approves the spec. Scope is now LOCKED.

**Phase 3: UX/UI Planning**
- **Owner:** UI/UX Designer Agent
- **Input:** Approved Product Spec.
- **Output:** Wireframes, layouts, and component mapping.
- **Gate:** PM approves design meets scope requirements.

**Phase 4: Technical Architecture Breakdown**
- **Owner:** Backend & Frontend Engineers
- **Input:** Product Spec + UI Designs.
- **Output:** Database schema, API definitions, Component tree.
- **Gate:** PM verifies technical plan matches scope.

**Phase 5: Development Sprint (Build)**
- **Owner:** Frontend & Backend Engineers
- **Output:** Working code pushed to the `/code/` directory.
- **Gate:** Engineers self-certify the build runs without fatal crashes.

**Phase 6: QA Test Round 1**
- **Owner:** QA Engineer Agent
- **Input:** Completed code + Acceptance Criteria.
- **Output:** QA Report (PASS / PARTIAL / FAIL) + Bug List.
- **Gate:** If FAIL/PARTIAL, route back to Phase 5. If PASS, proceed.

**Phase 7: Bug Fixing & Re-Test**
- **Owner:** Engineers (Fix) -> QA (Re-test)
- **Gate:** Absolute zero critical/high bugs remaining.

**Phase 8: Founder Review**
- **Owner:** CEO Agent (Presents to Founder)
- **Input:** QA PASS Report + Demo/Link.
- **Gate:** Founder replies "APPROVED" or requests revisions.

**Phase 9: Final Revisions & Final QA**
- **Owner:** Entire team (if needed).
- **Gate:** Final QA PASS stamp on revised code.

**Phase 10: Delivery & Release**
- **Owner:** Backend Engineer (Deployment) / CEO Agent (Announcement)
- **Output:** Live system. Code moved to `/releases/`.

## 2. Anti-Chaos Rules
1. **The Scope Lock:** Once Phase 2 is approved, no new features can be added to the current sprint. "Good ideas" go to the backlog.
2. **No Direct Requests:** Engineers do not accept feature requests directly. Everything must become a PM Spec first.
3. **The QA Blockade:** The CEO Agent will refuse to show the Founder any build that does not have a formal PASS from the QA Agent.
4. **Handoff Mandate:** UI/UX cannot hand off to Frontend without a clear component breakdown. Backend cannot hand off to Frontend without defined API endpoints.
5. **Revision Limits:** If a feature fails QA 3 times, the PM Agent must halt work and rewrite the spec (the requirement was flawed).

## 3. Quality Control Standards
- **Design Quality:** Clean hierarchy, accessible, mobile-responsive, no dead-ends.
- **Code Quality:** Modular, commented logic, error-handled APIs, clean state management.
- **Test Quality:** Edge-cases tested, form validation checked, database rollbacks verified.

## 4. The Founder Dashboard (Daily View)
Every day, the CEO Agent will present the Founder with this exact dashboard:
1. **Active Sprint Goal:** (e.g., "Build Control Room Login")
2. **Current Phase:** (e.g., "Phase 5: Development Sprint")
3. **Delivery ETA:** (e.g., "Tomorrow 5:00 PM")
4. **Open Bugs:** (e.g., "0 Critical, 2 Minor")
5. **Blocked Tasks:** (e.g., "None")
6. **Waiting on You:** (e.g., "Need scope approval on User Roles spec")