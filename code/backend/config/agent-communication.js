// config/agent-communication.js
// Agent Communication Infrastructure — wired into the existing backend
// Provides: PostgreSQL connection, Redis pub/sub, BullMQ scheduler

const { Pool } = require('pg');
const Redis = require('ioredis');
const { CHANNELS, createPubSubMessage } = require('./pubsub-channels');

// ============================================================
// PostgreSQL Connection Pool
// ============================================================
const pgPool = new Pool({
  host: process.env.PG_HOST || 'localhost',
  port: parseInt(process.env.PG_PORT || '5432'),
  database: process.env.PG_DATABASE || 'nodi_agent_comm',
  user: process.env.PG_USER || 'postgres',
  password: process.env.PG_PASSWORD || 'nodi2026',
  max: 10,
  idleTimeoutMillis: 30000,
});

// ============================================================
// Redis Connection
// ============================================================
const redis = new Redis({
  host: process.env.REDIS_HOST || 'localhost',
  port: parseInt(process.env.REDIS_PORT || '6379'),
  retryStrategy: (times) => Math.min(times * 50, 2000),
});

redis.on('connect', () => console.log('[AgentComm] Redis connected'));
redis.on('error', (err) => console.error('[AgentComm] Redis error:', err.message));

// ============================================================
// Event Logging (writes to Postgres team_events + Redis pub/sub)
// ============================================================
async function logEvent(agentId, eventType, description, metadata = {}, outcome = 'unknown') {
  try {
    // Write to PostgreSQL
    const result = await pgPool.query(
      `INSERT INTO team_events (agent_id, event_type, description, metadata, outcome)
       VALUES ($1, $2, $3, $4, $5) RETURNING id`,
      [agentId, eventType, description, JSON.stringify(metadata), outcome]
    );

    // Publish to Redis
    const msg = createPubSubMessage(agentId, eventType, description, metadata);
    redis.publish(eventType, msg).catch(() => {});

    return result.rows[0].id;
  } catch (err) {
    console.error(`[AgentComm] Failed to log event: ${err.message}`);
    return null;
  }
}

// ============================================================
// Agent Request (cross-agent handoff)
// ============================================================
async function createAgentRequest(fromAgent, toAgent, title, description, priority = 'medium') {
  try {
    const result = await pgPool.query(
      `INSERT INTO agent_requests (from_agent, to_agent, request_type, title, description, priority)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING id`,
      [fromAgent, toAgent, 'handoff', title, description, priority]
    );

    await logEvent(fromAgent, CHANNELS.AGENT_HANDOFF,
      `${fromAgent} → ${toAgent}: ${title}`,
      { request_id: result.rows[0].id, priority }
    );

    return result.rows[0].id;
  } catch (err) {
    console.error(`[AgentComm] Request failed: ${err.message}`);
    return null;
  }
}

// ============================================================
// Record a Decision
// ============================================================
async function recordDecision(title, context, decision, reasoning, decidedBy, alternatives = []) {
  try {
    const result = await pgPool.query(
      `INSERT INTO decisions (title, context, decision, reasoning, decided_by, alternatives)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING id`,
      [title, context, decision, reasoning, decidedBy, alternatives]
    );

    await logEvent(decidedBy, 'decision.made', `Decision: ${title}`, { decision_id: result.rows[0].id });

    return result.rows[0].id;
  } catch (err) {
    console.error(`[AgentComm] Decision failed: ${err.message}`);
    return null;
  }
}

// ============================================================
// Memory Store / Recall
// ============================================================
async function storeShortTerm(agentId, key, value) {
  try {
    await pgPool.query(
      `INSERT INTO short_term_memory (agent_id, key, value)
       VALUES ($1, $2, $3)
       ON CONFLICT (agent_id, key) DO UPDATE SET value = $3, expires_at = NOW() + INTERVAL '24 hours'`,
      [agentId, key, JSON.stringify(value)]
    );
  } catch (err) {
    console.error(`[AgentComm] STM store failed: ${err.message}`);
  }
}

async function getShortTerm(agentId, key) {
  try {
    const result = await pgPool.query(
      `SELECT value FROM short_term_memory
       WHERE agent_id = $1 AND key = $2 AND expires_at > NOW()`,
      [agentId, key]
    );
    return result.rows.length > 0 ? result.rows[0].value : null;
  } catch (err) {
    return null;
  }
}

async function storeEpisodic(agentId, episodeType, summary, details = {}, tags = []) {
  try {
    const result = await pgPool.query(
      `INSERT INTO episodic_memory (agent_id, episode_type, summary, details, tags)
       VALUES ($1, $2, $3, $4, $5) RETURNING id`,
      [agentId, episodeType, summary, JSON.stringify(details), tags]
    );
    
    // After 3 occurrences of same type, promote to semantic
    const count = await pgPool.query(
      `SELECT COUNT(*) as cnt FROM episodic_memory
       WHERE agent_id = $1 AND episode_type = $2`,
      [agentId, episodeType]
    );
    
    if (parseInt(count.rows[0].cnt) >= 3) {
      const lastValue = await pgPool.query(
        `SELECT summary FROM episodic_memory
         WHERE agent_id = $1 AND episode_type = $2
         ORDER BY created_at DESC LIMIT 1`,
        [agentId, episodeType]
      );
      
      if (lastValue.rows.length > 0) {
        // Promote to semantic memory
        await pgPool.query(
          `INSERT INTO semantic_memory (agent_id, key, value, confidence, source_episode)
           VALUES ($1, $2, $3, $4, $5)
           ON CONFLICT (agent_id, key) DO UPDATE SET
             value = $3, confidence = LEAST(confidence + 0.1, 1.0), updated_at = NOW()`,
          [agentId, `pattern:${episodeType}`, lastValue.rows[0].summary, Math.min(0.3 + parseInt(count.rows[0].cnt) * 0.1, 1.0), result.rows[0].id]
        );
        
        redis.publish('memory.promoted', createPubSubMessage(agentId, 'memory.promoted',
          `Pattern "${episodeType}" promoted to semantic memory (occurrence #${count.rows[0].cnt})`));
      }
    }
    
    return result.rows[0].id;
  } catch (err) {
    console.error(`[AgentComm] Episodic store failed: ${err.message}`);
    return null;
  }
}

// ============================================================
// Health Check
// ============================================================
async function healthCheck() {
  const results = { postgres: false, redis: false };
  try {
    await pgPool.query('SELECT 1');
    results.postgres = true;
  } catch (e) { results.postgres_error = e.message; }
  try {
    await redis.ping();
    results.redis = true;
  } catch (e) { results.redis_error = e.message; }
  return results;
}

// ============================================================
// Graceful Shutdown
// ============================================================
async function shutdown() {
  console.log('[AgentComm] Shutting down...');
  await pgPool.end();
  redis.disconnect();
}

// Record initial architecture decisions
async function seedInitialDecisions() {
  await recordDecision(
    'Why PostgreSQL for agent communication',
    'We needed a shared database for 40 agents to log events, store decisions, and cross-communicate',
    'PostgreSQL with proper schema and indexes',
    'SQLite cannot handle concurrent writes from 40 agents. PostgreSQL provides connection pooling, concurrent writes, JSONB for flexible metadata, GIN indexes for tag search, and supports vector extensions for semantic search',
    'CEO + PM',
    ['SQLite (too slow for concurrent writes)', 'MongoDB (less structured)']
  );
  
  await recordDecision(
    'Why Redis for agent pub/sub',
    'Agents need real-time awareness of events without polling the database',
    'Redis pub/sub with channel-based subscriptions',
    'Redis is already in our stack plan. It provides sub-millisecond pub/sub, built-in channels, and can scale with Redis Cluster. BullMQ also uses Redis',
    'CEO + PM',
    ['RabbitMQ (more complex for our scale)', 'Postgres LISTEN/NOTIFY (less features)']
  );
}

module.exports = {
  pgPool, redis,
  logEvent, createAgentRequest, recordDecision,
  storeShortTerm, getShortTerm, storeEpisodic,
  healthCheck, shutdown, seedInitialDecisions,
  CHANNELS,
};
