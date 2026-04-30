# Nodi Growth Control Room V1 - Backend Architecture Plan

**Project:** Nodi Growth Control Room V1
**Backend Module:** Architecture Plan & Foundation
**Approved Stack:** Node.js + Express.js + SQLite (`better-sqlite3`)
**Objective:** Provide a fast, simple, and scalable backend architecture to support the frontend MVP.
**Author:** Backend Engineer Agent

---

## 1. Final Database Schema (SQLite)

We will use SQLite for fast, zero-config local storage, perfect for MVP and single VPS deployment.

### Tables

**`users`**
- `id` (TEXT/UUID) - Primary Key
- `name` (TEXT) - e.g., "Founder", "CEO Agent"
- `role` (TEXT) - e.g., "admin", "member"
- `created_at` (DATETIME) - Default CURRENT_TIMESTAMP

**`initiatives`**
- `id` (TEXT/UUID) - Primary Key
- `title` (TEXT) - Required
- `description` (TEXT)
- `owner_id` (TEXT) - Foreign Key (`users.id`)
- `status` (TEXT) - Enum: `Backlog`, `In Progress`, `Pending Approval`, `Approved`, `Rejected`, `Archived`
- `created_at` (DATETIME) - Default CURRENT_TIMESTAMP
- `updated_at` (DATETIME) - Triggers/updates on change

**`approval_requests`**
- `id` (TEXT/UUID) - Primary Key
- `initiative_id` (TEXT) - Foreign Key (`initiatives.id`)
- `submitter_id` (TEXT) - Foreign Key (`users.id`)
- `approver_id` (TEXT) - Foreign Key (`users.id`), Nullable
- `status` (TEXT) - Enum: `Pending`, `Approved`, `Rejected`
- `notes` (TEXT) - Optional feedback
- `created_at` (DATETIME) - Default CURRENT_TIMESTAMP
- `resolved_at` (DATETIME) - Set when Approved/Rejected

**`metrics`**
- `id` (TEXT/UUID) - Primary Key
- `name` (TEXT) - e.g., "Weekly Signups", "CAC"
- `value` (REAL) - Numeric value
- `date_recorded` (DATE) - Required

---

## 2. API Endpoints List

**Users**
- `GET /api/users` - List all users (for assignment dropdowns)

**Initiatives**
- `GET /api/initiatives` - List initiatives (Supports filters: `?status=In Progress`, `?owner_id=123`)
- `POST /api/initiatives` - Create a new initiative
- `GET /api/initiatives/:id` - Get details of a single initiative
- `PUT /api/initiatives/:id` - Update an initiative (Title, Description). **Fails if status is `Pending Approval`.**
- `PATCH /api/initiatives/:id/status` - Move card on Kanban board

**Approvals**
- `GET /api/approvals` - List all `Pending` approval requests
- `POST /api/approvals` - Submit an initiative for approval (Creates an `approval_request` and sets initiative status to `Pending Approval`)
- `POST /api/approvals/:id/resolve` - Approve or reject a request. Body: `{ action: "approve" | "reject", notes: "Optional feedback" }`

**Metrics**
- `GET /api/metrics/summary` - Fetch top 3-5 KPIs, Growth Velocity, and Approval Bottleneck.
- `POST /api/metrics` - Manually input a metric value.

---

## 3. Folder Structure

```text
/backend
├── /src
│   ├── /config
│   │   └── db.js               # SQLite connection setup using better-sqlite3
│   ├── /controllers
│   │   ├── initiativeController.js
│   │   ├── approvalController.js
│   │   ├── metricController.js
│   │   └── userController.js
│   ├── /routes
│   │   ├── index.js
│   │   ├── initiatives.js
│   │   ├── approvals.js
│   │   └── metrics.js
│   ├── /middlewares
│   │   ├── errorHandler.js     # Global error handling
│   │   └── validateReq.js      # Basic JSON payload validation
│   ├── app.js                  # Express app setup & middleware config
│   └── server.js               # Entry point, binds to port
├── package.json
├── schema.sql                  # Raw SQL for initial table creation
└── db.sqlite                   # Auto-generated SQLite database
```

---

## 4. App Architecture & Data Flow

1. **Client Request:** React frontend sends a JSON REST request to Node.js.
2. **Routing & Middleware:** Express routing validates the payload and checks if the initiative is locked (e.g., in `Pending Approval` state).
3. **Controller/DB Access:** The controller executes raw SQL queries directly via `better-sqlite3`. We bypass complex ORMs to maximize speed and simplicity for V1. `better-sqlite3` runs synchronous queries which are incredibly fast for local SQLite.
4. **Response:** Controller returns clean JSON payload.
5. **State Optimism:** Backend is designed to respond in < 50ms, allowing frontend optimistic UI to feel instantaneous.

---

## 5. Status Transition Rules

- `Backlog` ↔ `In Progress`
- `In Progress` → `Pending Approval` (Triggers approval request, locks edits)
- `Pending Approval` → `Approved` (Via Approval Gateway)
- `Pending Approval` → `Rejected` (Returns to `In Progress` status for revisions)
- Any state → `Archived` (Soft delete/hide)

---

## 6. Approval Logic

1. **Submission:** When a user calls `POST /api/approvals` with an `initiative_id`:
   - Initiative status updates to `Pending Approval`.
   - A record is created in `approval_requests`.
   - *Lock Rule:* `PUT /api/initiatives/:id` will throw a `403 Forbidden` if it targets a pending initiative. Only status can be changed via the Approval endpoint.
2. **Resolution:** Founder uses `POST /api/approvals/:id/resolve`.
   - If **Approve**: `approval_requests.status` = 'Approved'. `initiatives.status` = 'Approved'.
   - If **Reject**: `approval_requests.status` = 'Rejected', saves rejection `notes`. `initiatives.status` = 'In Progress' so the team can edit it again.

---

## 7. Metrics Input Method (Manual for V1)

- **Input:** Metrics will be manually entered via `POST /api/metrics` using Postman, a curl script, or a hidden raw-input form on the frontend.
- **Computed Metrics (Dynamic):**
  - **Growth Velocity:** Calculated dynamically by counting initiatives moved to `Approved` in the last 7 days.
  - **Approval Bottleneck Indicator:** Calculated by averaging `(resolved_at - created_at)` for recent records in the `approval_requests` table.

---

## 8. Deployment Method on VPS

Deployment uses standard Linux/Node practices for maximum reliability.
1. **Host:** Ubuntu VPS.
2. **Web Server:** Nginx configured as a reverse proxy, routing `/api/*` traffic to the Node.js internal port (e.g., 3000).
3. **Process Manager:** PM2 (`pm2 start src/server.js --name "control-room-api"`) to keep the Node app running and restart it on crashes.
4. **Persistence:** The `db.sqlite` file sits in the app directory. A simple cron job will copy `db.sqlite` to an S3 bucket or secondary storage daily for backups.

---

## 9. Build Order for Backend Modules

- **Day 1: Foundation & Users**
  - Initialize Node + Express + `better-sqlite3`.
  - Write and execute `schema.sql`.
  - Build and test Users API (seed default Founder & CEO users).
- **Day 1.5: Core CRUD (Initiatives)**
  - Build `GET`, `POST`, `PUT` endpoints for Initiatives.
  - Build Kanban status update endpoint (`PATCH`).
- **Day 2: The Approval Engine**
  - Implement the `Pending Approval` locking logic.
  - Build Approval Request generation and Resolution APIs.
- **Day 2.5: Metrics & Polish**
  - Build Metrics manual entry endpoint.
  - Write custom SQL queries for Velocity and Bottleneck stats.
  - Final integration testing with Postman before Frontend handoff.