# Nodi AI Control Room v2 — Backend API Documentation

**Documented by:** Backend Engineer Agent  
**Date:** 2026-04-29  
**Base URL:** `http://76.13.247.115:3000/api`  
**Auth:** `x-api-key: nodi-dev-key-2026`

---

## Endpoint Reference

### Health
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Server health check |

### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | List all users |

### Initiatives
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/initiatives` | List initiatives (filter: ?status=, ?owner_id=) |
| GET | `/api/initiatives/:id` | Get single initiative |
| POST | `/api/initiatives` | Create initiative |
| PUT | `/api/initiatives/:id` | Update initiative (title, description) |
| PATCH | `/api/initiatives/:id/status` | Transition status (validated state machine) |
| POST | `/api/initiatives/:id/override` | CEO override (bypass state machine) |

### Approvals
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/approvals` | List approval requests |
| POST | `/api/approvals` | Submit for approval |
| POST | `/api/approvals/:id/resolve` | Approve or reject (action: "approve"|"reject") |

### Metrics
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/metrics/summary` | Get metrics summary + latest values |
| POST | `/api/metrics` | Record metric (name, value, date_recorded) |

### Agents
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/agents` | List all agent .md files from /agents/ dirs |

### Activity
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/activity` | Get outputs list, daily log, session status |

### Tasks
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | List tasks (filter: ?agent=, ?status=, ?to_agent=) |
| GET | `/api/tasks/pending/:agent` | Get pending tasks for specific agent |
| POST | `/api/tasks` | Create task |
| PATCH | `/api/tasks/:id/status` | Update task status (Pending|In Progress|Done|Blocked) |
| PATCH | `/api/tasks/:id/output` | Save task output + mark Done |

### Messages
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/messages/:agent` | Get messages for an agent |
| GET | `/api/messages/thread/:from/:to` | Get conversation thread between two agents |
| POST | `/api/messages` | Send a message (from_agent, to_agent, message) |

---

## Data Models

### Initiative
```
{ id, title, description, owner_id, status, override_log, created_at, updated_at }
```

### Task (agent_tasks)
```
{ id, from_agent, to_agent, task_title, task_brief, priority, status, output, created_at, updated_at, completed_at }
```

### Message (agent_messages)
```
{ id, from_agent, to_agent, message, read, created_at }
```

### Approval Request
```
{ id, initiative_id, submitter_id, status, notes, approver_id, created_at, resolved_at }
```

### Metric
```
{ id, name, value, date_recorded }
```

---

## Frontend Integration Map

| Control Room Page | API Endpoints Used |
|---|---|
| Mission Control | GET /api/agents, GET /api/tasks, GET /api/metrics/summary, GET /api/activity |
| Agent Floor | GET /api/agents, GET /api/tasks/pending/:agent |
| Prospect Room | Static demo data |
| Communications Hub | GET /api/messages/:agent, GET /api/messages/thread/:from/:to, POST /api/messages |
| Operations Board | GET /api/tasks, PATCH /api/tasks/:id/status |
| Intelligence Center | GET /api/activity (outputs list) |
| Finance Desk | Static ROI calculations |
| Morning Briefing | GET /api/tasks, GET /api/activity, GET /api/metrics/summary |

---

*Documentation complete — all endpoints verified against server.js source.*
