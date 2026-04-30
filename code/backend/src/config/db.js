const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const dbPath = path.resolve(__dirname, '../../db.sqlite');
const schemaPath = path.resolve(__dirname, '../../schema.sql');
const seedPath = path.resolve(__dirname, '../../seed.sql');

let db;

function initDB() {
    try {
        db = new Database(dbPath, { verbose: console.log });
        
        // Execute schema
        const schema = fs.readFileSync(schemaPath, 'utf8');
        db.exec(schema);
        console.log('Database schema initialized.');

        // Migrations for existing databases
        try {
            db.exec("ALTER TABLE initiatives ADD COLUMN override_log TEXT DEFAULT '[]'");
            console.log('Migration: Added override_log column to initiatives table.');
        } catch (migrateErr) {
            // Column already exists — safe to ignore
        }

        // Migration: Ensure agent_activity_log table exists
        try {
            db.exec(`
                CREATE TABLE IF NOT EXISTS agent_activity_log (
                    id TEXT PRIMARY KEY,
                    timestamp TEXT NOT NULL,
                    agent TEXT NOT NULL,
                    action_type TEXT NOT NULL,
                    description TEXT NOT NULL,
                    task_id TEXT,
                    metadata TEXT
                )
            `);
            console.log('Migration: Ensured agent_activity_log table exists.');
        } catch (migrateErr) {
            console.error('Migration error for agent_activity_log:', migrateErr.message);
        }

        // Migration: Prospects table (Week 1-3 Feature Build)
        try {
            db.exec(`
                CREATE TABLE IF NOT EXISTS prospects (
                    id TEXT PRIMARY KEY,
                    name TEXT NOT NULL,
                    company TEXT,
                    channel TEXT DEFAULT 'whatsapp',
                    phone TEXT,
                    lead_score INTEGER DEFAULT 50,
                    stage TEXT DEFAULT 'new' CHECK(stage IN ('new','contacted','qualified','proposal','negotiation','closed','lost')),
                    status TEXT DEFAULT 'active' CHECK(status IN ('active','inactive','converted')),
                    last_contacted TEXT,
                    override_mode INTEGER DEFAULT 0,
                    assigned_agent TEXT,
                    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
                )
            `);
            console.log('Migration: Created prospects table.');
        } catch (migrateErr) {
            console.error('Migration error for prospects:', migrateErr.message);
        }

        // Migration: Prospect responses table (Week 1-3 Feature Build)
        try {
            db.exec(`
                CREATE TABLE IF NOT EXISTS prospect_responses (
                    id TEXT PRIMARY KEY,
                    prospect_id TEXT NOT NULL,
                    message TEXT NOT NULL,
                    direction TEXT NOT NULL CHECK(direction IN ('inbound','outbound')),
                    channel TEXT DEFAULT 'whatsapp',
                    sent_by_ai INTEGER DEFAULT 1,
                    handled INTEGER DEFAULT 0,
                    escalated INTEGER DEFAULT 0,
                    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                    FOREIGN KEY (prospect_id) REFERENCES prospects(id)
                )
            `);
            console.log('Migration: Created prospect_responses table.');
        } catch (migrateErr) {
            console.error('Migration error for prospect_responses:', migrateErr.message);
        }

        // Migration: Approval requests v2 table (Week 1-3 Feature Build)
        try {
            db.exec(`
                CREATE TABLE IF NOT EXISTS approval_requests_v2 (
                    id TEXT PRIMARY KEY,
                    title TEXT NOT NULL,
                    description TEXT,
                    requester TEXT NOT NULL,
                    status TEXT DEFAULT 'pending' CHECK(status IN ('pending','approved','rejected')),
                    telegram_message_id INTEGER,
                    resolved_at TEXT,
                    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
                )
            `);
            console.log('Migration: Created approval_requests_v2 table.');
        } catch (migrateErr) {
            console.error('Migration error for approval_requests_v2:', migrateErr.message);
        }

        // Migration: morning_briefing_log table
        try {
            db.exec(`
                CREATE TABLE IF NOT EXISTS morning_briefing_log (
                    id TEXT PRIMARY KEY,
                    date TEXT NOT NULL UNIQUE,
                    sent_at TEXT NOT NULL,
                    message TEXT
                )
            `);
            console.log('Migration: Created morning_briefing_log table.');
        } catch (migrateErr) {
            console.error('Migration error for morning_briefing_log:', migrateErr.message);
        }

        // Migration: Add indices for new tables
        try {
            db.exec(`
                CREATE INDEX IF NOT EXISTS idx_prospects_stage ON prospects(stage);
                CREATE INDEX IF NOT EXISTS idx_prospects_lead_score ON prospects(lead_score);
                CREATE INDEX IF NOT EXISTS idx_prospect_responses_prospect ON prospect_responses(prospect_id);
                CREATE INDEX IF NOT EXISTS idx_prospect_responses_created ON prospect_responses(created_at);
                CREATE INDEX IF NOT EXISTS idx_prospect_responses_handled ON prospect_responses(handled);
                CREATE INDEX IF NOT EXISTS idx_approval_v2_status ON approval_requests_v2(status);
            `);
            console.log('Migration: Created indices for new tables.');
        } catch (migrateErr) {
            console.error('Migration error for indices:', migrateErr.message);
        }

        // Migration: Add updated_at column to prospects table
        try {
            db.exec('ALTER TABLE prospects ADD COLUMN updated_at TEXT');
            console.log('Migration: Added updated_at column to prospects table.');
        } catch (migrateErr) {
            if (!migrateErr.message.includes('duplicate column')) {
                console.error('Migration error for prospects.updated_at:', migrateErr.message);
            }
        }

        // Migration: Add token cost columns to agent_tasks (Supplemental Task B)
        try {
            db.exec('ALTER TABLE agent_tasks ADD COLUMN prompt_tokens INTEGER DEFAULT 0');
            console.log('Migration: Added prompt_tokens to agent_tasks.');
        } catch (migrateErr) {
            if (!migrateErr.message.includes('duplicate column')) {
                console.error('Migration error for prompt_tokens:', migrateErr.message);
            }
        }
        try {
            db.exec('ALTER TABLE agent_tasks ADD COLUMN completion_tokens INTEGER DEFAULT 0');
            console.log('Migration: Added completion_tokens to agent_tasks.');
        } catch (migrateErr) {
            if (!migrateErr.message.includes('duplicate column')) {
                console.error('Migration error for completion_tokens:', migrateErr.message);
            }
        }
        try {
            db.exec('ALTER TABLE agent_tasks ADD COLUMN cost_usd REAL DEFAULT 0.0');
            console.log('Migration: Added cost_usd to agent_tasks.');
        } catch (migrateErr) {
            if (!migrateErr.message.includes('duplicate column')) {
                console.error('Migration error for cost_usd:', migrateErr.message);
            }
        }

        // Migration: Add parent_task_id to agent_tasks (Fix 3: task hierarchy)
        try {
            db.exec('ALTER TABLE agent_tasks ADD COLUMN parent_task_id TEXT REFERENCES agent_tasks(id)');
            console.log('Migration: Added parent_task_id to agent_tasks.');
        } catch (migrateErr) {
            if (!migrateErr.message.includes('duplicate column')) {
                console.error('Migration error for parent_task_id:', migrateErr.message);
            }
        }
        try {
            db.exec('CREATE INDEX IF NOT EXISTS idx_tasks_parent ON agent_tasks(parent_task_id)');
            console.log('Migration: Created parent_task_id index.');
        } catch (migrateErr) {
            console.error('Migration error for parent_task_id index:', migrateErr.message);
        }

        // Migration: Agent Status table (Fix 1: live agent status tracking)
        try {
            db.exec(`
                CREATE TABLE IF NOT EXISTS agent_status (
                    id TEXT PRIMARY KEY,
                    agent_name TEXT NOT NULL UNIQUE,
                    status TEXT NOT NULL DEFAULT 'Standby' CHECK(status IN ('Active','Standby','Blocked','Idle')),
                    current_task_id TEXT,
                    current_task_title TEXT,
                    updated_at TEXT DEFAULT CURRENT_TIMESTAMP
                )
            `);
            console.log('Migration: Created agent_status table.');
        } catch (migrateErr) {
            console.error('Migration error for agent_status:', migrateErr.message);
        }
        try {
            db.exec('CREATE INDEX IF NOT EXISTS idx_agent_status_name ON agent_status(agent_name)');
            db.exec('CREATE INDEX IF NOT EXISTS idx_agent_status_status ON agent_status(status)');
            console.log('Migration: Created agent_status indices.');
        } catch (migrateErr) {
            console.error('Migration error for agent_status indices:', migrateErr.message);
        }

        // Execute seeds (optional but helpful for dev)
        const seed = fs.readFileSync(seedPath, 'utf8');
        db.exec(seed);
        console.log('Database seeded with initial data.');

        return db;
    } catch (err) {
        console.error('Failed to initialize database:', err);
        process.exit(1);
    }
}

function getDB() {
    if (!db) {
        initDB();
    }
    return db;
}

module.exports = {
    initDB,
    getDB
};
