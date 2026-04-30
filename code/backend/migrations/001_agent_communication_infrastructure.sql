-- Migration: 001_create_agent_communication_infrastructure.sql
-- Creates all tables for agent-to-agent communication and memory
-- Requires: PostgreSQL 14+ with pgvector extension

BEGIN;

-- ============================================================
-- 1. Enable Extensions
-- ============================================================
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
-- pgvector not available yet

-- ============================================================
-- 2. team_events — every action any agent takes
-- ============================================================
CREATE TABLE team_events (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  agent_id        TEXT NOT NULL,
  event_type      TEXT NOT NULL,
  description     TEXT NOT NULL,
  metadata        JSONB DEFAULT '{}'::jsonb,
  outcome         TEXT DEFAULT 'unknown',
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_team_events_agent ON team_events(agent_id);
CREATE INDEX idx_team_events_type ON team_events(event_type);
CREATE INDEX idx_team_events_created ON team_events(created_at DESC);

-- ============================================================
-- 3. decisions — settled questions, no re-asking
-- ============================================================
CREATE TABLE decisions (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title           TEXT NOT NULL,
  context         TEXT NOT NULL,
  decision        TEXT NOT NULL,
  alternatives    TEXT[] DEFAULT '{}',
  reasoning       TEXT NOT NULL,
  decided_by      TEXT NOT NULL,
  tags            TEXT[] DEFAULT '{}',
  superseded_by   UUID REFERENCES decisions(id),
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_decisions_tags ON decisions USING GIN(tags);
CREATE INDEX idx_decisions_title ON decisions(title);

-- ============================================================
-- 4. agent_requests — cross-agent communication
-- ============================================================
CREATE TABLE agent_requests (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  from_agent      TEXT NOT NULL,
  to_agent        TEXT NOT NULL,
  request_type    TEXT NOT NULL,
  title           TEXT NOT NULL,
  description     TEXT,
  priority        TEXT DEFAULT 'medium',
  status          TEXT DEFAULT 'open',
  response        TEXT,
  assigned_episode UUID REFERENCES team_events(id),
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  resolved_at     TIMESTAMPTZ
);

CREATE INDEX idx_agent_requests_to ON agent_requests(to_agent, status);
CREATE INDEX idx_agent_requests_from ON agent_requests(from_agent);
CREATE INDEX idx_agent_requests_status ON agent_requests(status);

-- ============================================================
-- 5. short_term_memory (24h TTL)
-- ============================================================
CREATE TABLE short_term_memory (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  agent_id        TEXT NOT NULL,
  key             TEXT NOT NULL,
  value           JSONB NOT NULL,
  expires_at      TIMESTAMPTZ DEFAULT (NOW() + INTERVAL '24 hours'),
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(agent_id, key)
);

CREATE INDEX idx_short_term_agent ON short_term_memory(agent_id);
CREATE INDEX idx_short_term_expires ON short_term_memory(expires_at);

-- ============================================================
-- 6. episodic_memory — "what happened"
-- ============================================================
CREATE TABLE episodic_memory (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  agent_id        TEXT NOT NULL,
  episode_type    TEXT NOT NULL,
  summary         TEXT NOT NULL,
  details         JSONB DEFAULT '{}'::jsonb,
  tags            TEXT[] DEFAULT '{}',
  created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_episodic_agent ON episodic_memory(agent_id);
CREATE INDEX idx_episodic_type ON episodic_memory(episode_type);
CREATE INDEX idx_episodic_created ON episodic_memory(created_at DESC);
CREATE INDEX idx_episodic_tags ON episodic_memory USING GIN(tags);

-- ============================================================
-- 7. semantic_memory — facts with vector search
-- ============================================================
CREATE TABLE semantic_memory (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  agent_id        TEXT NOT NULL,
  key             TEXT NOT NULL,
  value           TEXT NOT NULL,
  confidence      REAL DEFAULT 0.5,
  source_episode  UUID REFERENCES episodic_memory(id),
  embedding       VECTOR(384),
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(agent_id, key)
);

CREATE INDEX idx_semantic_agent ON semantic_memory(agent_id);
CREATE INDEX idx_semantic_key ON semantic_memory(key);
CREATE INDEX idx_semantic_confidence ON semantic_memory(confidence DESC);

-- ============================================================
-- 8. procedural_memory — playbooks (versioned)
-- ============================================================
CREATE TABLE procedural_memory (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  agent_id        TEXT NOT NULL,
  title           TEXT NOT NULL,
  playbook        TEXT NOT NULL,
  tags            TEXT[] DEFAULT '{}',
  version         INT DEFAULT 1,
  created_at      TIMESTAMPTZ DEFAULT NOW(),
  updated_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_procedural_agent ON procedural_memory(agent_id);
CREATE INDEX idx_procedural_tags ON procedural_memory USING GIN(tags);

COMMIT;
