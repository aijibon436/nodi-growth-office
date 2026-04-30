# QA Backend Audit Report

**Project:** Nodi Growth Control Room V1
**Test Module:** Backend API Functional Audit
**Date:** 2026-04-26
**Approval Status:** QA Review Complete

## Test Summary
I conducted a functional API audit and static code review of the `src/server.js` backend endpoints using automated scripts to verify the core requirements (synchronous SQLite writes, edit locking for "Pending Approval", and transaction wrapping for approval logic). 

## Expected Behavior Checklist
- [x] Endpoints (POST/PUT/PATCH) write synchronously to SQLite.
- [x] Approval resolutions are wrapped in transactions.
- [x] Edits to "Pending Approval" initiatives via `PUT` are blocked (403).
- [ ] The "Pending Approval" state is fully locked and cannot be bypassed. (FAILED)

## Passed Tests
1. **Synchronous Writes:** Verified that `better-sqlite3` operations are fully synchronous, preventing race conditions natively within the V8 thread.
2. **PUT Edit Lock:** Verified that `PUT /api/initiatives/:id` returns a `403 Forbidden` if the current status is `Pending Approval`.
3. **Transaction Logic:** Verified that `POST /api/approvals` and `POST /api/approvals/:id/resolve` correctly wrap both table updates (`initiatives` and `approval_requests`) in `db.transaction()`.

## Bugs Found

### 1. State Machine Bypass via PATCH (Severity: HIGH)
- **Endpoint:** `PATCH /api/initiatives/:id/status`
- **Issue:** The endpoint does not check if the initiative is currently locked in `Pending Approval`. A user can manually change the status of an initiative that is pending approval to `Approved` or `In Progress`, effectively bypassing the formal approval resolution workflow entirely.
- **Recommended Fix:** Add a check to prevent status updates via `PATCH` if the initiative's current status is `Pending Approval`.

### 2. Duplicate Approval Requests (Severity: MEDIUM)
- **Endpoint:** `POST /api/approvals`
- **Issue:** The endpoint does not verify the current status of the initiative before submitting it for approval. A user can call this endpoint on an initiative that is already `Pending Approval` or `Approved`, creating duplicate entries in the `approval_requests` table.
- **Recommended Fix:** Add a check to return `400 Bad Request` if the initiative's status is already `Pending Approval` or `Approved`.

### 3. Unrestricted Status on Creation (Severity: MEDIUM)
- **Endpoint:** `POST /api/initiatives`
- **Issue:** The endpoint accepts a `status` in the request body without validation. A user can create a new initiative directly into the `Pending Approval` or `Approved` state, bypassing the approval pipeline.
- **Recommended Fix:** Ignore the `status` payload in the POST body and force all new initiatives to start in `Backlog`.

## Final QA Verdict
**VERDICT: FAIL**

*Reasoning:* While the primary transaction logic and basic PUT lock are implemented correctly, the high-severity state machine bypasses (Bugs 1 and 3) compromise the integrity of the Approval Workflow. The backend should be updated to patch these loopholes before the Founder review.