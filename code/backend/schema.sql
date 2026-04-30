-- schema.sql
-- Nodi Growth Control Room V1 Database Schema

CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    role TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS initiatives (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    owner_id TEXT,
    status TEXT NOT NULL,
    override_log TEXT DEFAULT '[]',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (owner_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS approval_requests (
    id TEXT PRIMARY KEY,
    initiative_id TEXT NOT NULL,
    submitter_id TEXT NOT NULL,
    approver_id TEXT,
    status TEXT NOT NULL,
    notes TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    resolved_at DATETIME,
    FOREIGN KEY (initiative_id) REFERENCES initiatives(id),
    FOREIGN KEY (submitter_id) REFERENCES users(id),
    FOREIGN KEY (approver_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS metrics (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    value REAL NOT NULL,
    date_recorded DATE NOT NULL
);

-- Optimizations (BBE-002 fix)
CREATE INDEX IF NOT EXISTS idx_initiatives_status ON initiatives(status);
CREATE INDEX IF NOT EXISTS idx_initiatives_owner ON initiatives(owner_id);
CREATE INDEX IF NOT EXISTS idx_approvals_initiative ON approval_requests(initiative_id);
CREATE INDEX IF NOT EXISTS idx_approvals_status ON approval_requests(status);
CREATE INDEX IF NOT EXISTS idx_metrics_name ON metrics(name);
CREATE INDEX IF NOT EXISTS idx_metrics_date ON metrics(date_recorded);

-- Task Queue System Tables
CREATE TABLE IF NOT EXISTS agent_tasks (
    id TEXT PRIMARY KEY,
    from_agent TEXT NOT NULL,
    to_agent TEXT NOT NULL,
    task_title TEXT NOT NULL,
    task_brief TEXT,
    priority TEXT NOT NULL DEFAULT 'Medium' CHECK(priority IN ('High','Medium','Low')),
    status TEXT NOT NULL DEFAULT 'Pending' CHECK(status IN ('Pending','In Progress','Done','Blocked')),
    output TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    completed_at DATETIME
);

CREATE TABLE IF NOT EXISTS agent_messages (
    id TEXT PRIMARY KEY,
    from_agent TEXT NOT NULL,
    to_agent TEXT NOT NULL,
    message TEXT NOT NULL,
    read INTEGER NOT NULL DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_tasks_from ON agent_tasks(from_agent);
CREATE INDEX IF NOT EXISTS idx_tasks_to ON agent_tasks(to_agent);
CREATE INDEX IF NOT EXISTS idx_tasks_status ON agent_tasks(status);
CREATE INDEX IF NOT EXISTS idx_messages_from ON agent_messages(from_agent);
CREATE INDEX IF NOT EXISTS idx_messages_to ON agent_messages(to_agent);
CREATE INDEX IF NOT EXISTS idx_messages_read ON agent_messages(read);

-- Agent Activity Log Table
CREATE TABLE IF NOT EXISTS agent_activity_log (
    id TEXT PRIMARY KEY,
    timestamp TEXT NOT NULL,
    agent TEXT NOT NULL,
    action_type TEXT NOT NULL,
    description TEXT NOT NULL,
    task_id TEXT,
    metadata TEXT
);

CREATE INDEX IF NOT EXISTS idx_activity_log_agent ON agent_activity_log(agent);
CREATE INDEX IF NOT EXISTS idx_activity_log_timestamp ON agent_activity_log(timestamp);
CREATE INDEX IF NOT EXISTS idx_activity_log_task ON agent_activity_log(task_id);
CREATE INDEX IF NOT EXISTS idx_activity_log_action ON agent_activity_log(action_type);
