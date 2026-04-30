const express = require('express');
const cors = require('cors');
const crypto = require('crypto');
const fs = require('fs');
const { getDB, initDB } = require('./config/db');
const { logEvent, healthCheck, seedInitialDecisions } = require('../config/agent-communication');
const { scheduleAllTrainingJobs } = require('../config/agent-training-scheduler');

const app = express();
const PORT = process.env.PORT || 3000;

// Initialize Database
const db = initDB();

// Simple API Key Auth (BBE-003 fix) - Only protect API routes
const API_KEY = process.env.API_KEY || 'nodi-dev-key-2026';
function authMiddleware(req, res, next) {
  // Skip auth for health, frontend static files, and root path
  if (req.path === '/health' || req.path === '/api/agent-comm/health' || req.path === '/' || req.path.startsWith('/assets/') || req.path.startsWith('/@')) {
    return next();
  }
  // Only require auth for /api/* routes
  if (!req.path.startsWith('/api/')) {
    return next();
  }
  const key = req.headers['x-api-key'];
  if (key !== API_KEY) {
    return res.status(401).json({ success: false, error: 'Unauthorized: Invalid or missing API key' });
  }
  next();
}

// State machine: valid status transitions (BBE-001 fix)
const VALID_TRANSITIONS = {
  'Backlog': ['In Progress', 'Archived'],
  'In Progress': ['Pending Approval', 'Backlog', 'Archived'],
  'Pending Approval': ['Approved', 'Rejected'],  // Only via approval endpoint
  'Approved': ['Archived'],
  'Rejected': ['Backlog', 'Archived']
};

// Middlewares
app.use(cors());
app.use(express.json());
app.use(authMiddleware);

// Serve built frontend
// Agent Communication Routes
app.get('/api/agent-comm/stats', async (req, res) => {
  try {
    const { pgPool } = require('../config/agent-communication');
    const e = await pgPool.query('SELECT COUNT(*) as c FROM team_events');
    const d = await pgPool.query('SELECT COUNT(*) as c FROM decisions');
    const r = await pgPool.query("SELECT COUNT(*) FILTER (WHERE status='open') as open, COUNT(*) as total FROM agent_requests");
    res.json({ success: true, data: { events: parseInt(e.rows[0].c), decisions: parseInt(d.rows[0].c), requests: { open: parseInt(r.rows[0].open), total: parseInt(r.rows[0].total) } }});
  } catch(e) { res.status(500).json({ success: false, error: e.message }); }
});

app.get('/api/agent-comm/health', async (req, res) => {
  try { const hc = await healthCheck(); res.json({ success: true, data: hc }); }
  catch(e) { res.status(500).json({ success: false, error: e.message }); }
});

const path = require('path');
app.use(express.static(path.join(__dirname, '../../frontend/dist')));

// Routes

// 1. Health Route
app.get('/health', (req, res) => {
    res.json({ status: 'OK', message: 'Nodi Growth Control Room Backend is running' });
});

// 2. Core GET routes for Users
app.get('/api/users', (req, res) => {
    try {
        const users = db.prepare('SELECT * FROM users').all();
        res.json({ success: true, data: users });
    } catch (err) {
        console.error('Error fetching users:', err);
        res.status(500).json({ success: false, error: 'Internal Server Error' });
    }
});

// 3. Core GET routes for Initiatives
app.get('/api/initiatives', (req, res) => {
    try {
        const { status, owner_id } = req.query;
        let query = 'SELECT * FROM initiatives';
        const params = [];

        if (status || owner_id) {
            query += ' WHERE';
            const conditions = [];
            if (status) {
                conditions.push(' status = ?');
                params.push(status);
            }
            if (owner_id) {
                conditions.push(' owner_id = ?');
                params.push(owner_id);
            }
            query += conditions.join(' AND');
        }

        const initiatives = db.prepare(query).all(...params);
        res.json({ success: true, data: initiatives });
    } catch (err) {
        console.error('Error fetching initiatives:', err);
        res.status(500).json({ success: false, error: 'Internal Server Error' });
    }
});

app.get('/api/initiatives/:id', (req, res) => {
    try {
        const initiative = db.prepare('SELECT * FROM initiatives WHERE id = ?').get(req.params.id);
        if (!initiative) {
            return res.status(404).json({ success: false, error: 'Initiative not found' });
        }
        res.json({ success: true, data: initiative });
    } catch (err) {
        console.error('Error fetching initiative:', err);
        res.status(500).json({ success: false, error: 'Internal Server Error' });
    }
});

// 4. POST /api/initiatives
app.post('/api/initiatives', (req, res) => {
    try {
        const { title, description, owner_id } = req.body;
        if (!title) {
            return res.status(400).json({ success: false, error: 'Title is required' });
        }
        
        const id = crypto.randomUUID();
        const initStatus = 'Backlog';
        
        const stmt = db.prepare('INSERT INTO initiatives (id, title, description, owner_id, status) VALUES (?, ?, ?, ?, ?)');
        stmt.run(id, title, description || null, owner_id || null, initStatus);
        
        res.status(201).json({ success: true, data: { id, title, description, owner_id, status: initStatus } });
    } catch (err) {
        console.error('Error creating initiative:', err);
        res.status(500).json({ success: false, error: 'Internal Server Error' });
    }
});

// 5. PUT /api/initiatives/:id
app.put('/api/initiatives/:id', (req, res) => {
    try {
        const { id } = req.params;
        const { title, description } = req.body;
        
        // Check current status
        const initiative = db.prepare('SELECT status FROM initiatives WHERE id = ?').get(id);
        if (!initiative) {
            return res.status(404).json({ success: false, error: 'Initiative not found' });
        }
        
        if (initiative.status === 'Pending Approval') {
            return res.status(403).json({ success: false, error: 'Cannot edit initiative pending approval' });
        }
        
        const stmt = db.prepare('UPDATE initiatives SET title = ?, description = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?');
        stmt.run(title, description, id);
        
        res.json({ success: true, message: 'Initiative updated' });
    } catch (err) {
        console.error('Error updating initiative:', err);
        res.status(500).json({ success: false, error: 'Internal Server Error' });
    }
});

// 6. PATCH /api/initiatives/:id/status
app.patch('/api/initiatives/:id/status', (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        
        if (!status) {
            return res.status(400).json({ success: false, error: 'Status is required' });
        }
        
        const initiative = db.prepare('SELECT status FROM initiatives WHERE id = ?').get(id);
        if (!initiative) {
            return res.status(404).json({ success: false, error: 'Initiative not found' });
        }

        // State machine validation (BBE-001 fix)
        const currentStatus = initiative.status;
        const allowedNext = VALID_TRANSITIONS[currentStatus];
        
        if (!allowedNext || !allowedNext.includes(status)) {
            return res.status(403).json({ 
                success: false, 
                error: `Invalid transition from '${currentStatus}' to '${status}'. Valid transitions: ${(allowedNext || ['none']).join(', ')}` 
            });
        }

        if (currentStatus === 'Pending Approval') {
            return res.status(403).json({ success: false, error: 'Cannot change status of initiative pending approval' });
        }
        
        const stmt = db.prepare('UPDATE initiatives SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?');
        stmt.run(status, id);
        
        res.json({ success: true, message: 'Initiative status updated' });
    } catch (err) {
        console.error('Error updating initiative status:', err);
        res.status(500).json({ success: false, error: 'Internal Server Error' });
    }
});

// 7. POST /api/initiatives/:id/override — CEO Override (bypasses state machine)
const VALID_OVERRIDE_STATUSES = ['Backlog', 'In Progress', 'Pending Approval', 'Approved', 'Rejected', 'Archived'];
app.post('/api/initiatives/:id/override', (req, res) => {
    try {
        const { id } = req.params;
        const { status, notes } = req.body;

        if (!status) {
            return res.status(400).json({ success: false, error: 'Status is required' });
        }

        if (!VALID_OVERRIDE_STATUSES.includes(status)) {
            return res.status(400).json({ success: false, error: `Invalid status. Valid statuses: ${VALID_OVERRIDE_STATUSES.join(', ')}` });
        }

        const initiative = db.prepare('SELECT * FROM initiatives WHERE id = ?').get(id);
        if (!initiative) {
            return res.status(404).json({ success: false, error: 'Initiative not found' });
        }

        const previousStatus = initiative.status;
        const overrideAction = {
            from: previousStatus,
            to: status,
            timestamp: new Date().toISOString(),
            notes: notes || null
        };

        // Parse existing override_log, append this action, store back
        let overrideLog = [];
        try {
            overrideLog = JSON.parse(initiative.override_log || '[]');
        } catch (e) {
            overrideLog = [];
        }
        if (!Array.isArray(overrideLog)) overrideLog = [];
        overrideLog.push(overrideAction);

        const stmt = db.prepare('UPDATE initiatives SET status = ?, override_log = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?');
        stmt.run(status, JSON.stringify(overrideLog), id);

        res.json({
            success: true,
            message: 'Override applied successfully',
            data: {
                id,
                previous_status: previousStatus,
                new_status: status,
                override_log: overrideLog
            }
        });
    } catch (err) {
        console.error('Error overriding initiative status:', err);
        res.status(500).json({ success: false, error: 'Internal Server Error' });
    }
});

// 8. POST /api/approvals
app.post('/api/approvals', (req, res) => {
    try {
        const { initiative_id, submitter_id } = req.body;
        
        if (!initiative_id || !submitter_id) {
            return res.status(400).json({ success: false, error: 'initiative_id and submitter_id are required' });
        }
        
        const initiative = db.prepare('SELECT status FROM initiatives WHERE id = ?').get(initiative_id);
        if (!initiative) {
            return res.status(404).json({ success: false, error: 'Initiative not found' });
        }

        if (['Pending Approval', 'Approved'].includes(initiative.status)) {
            return res.status(400).json({ success: false, error: `Initiative is already ${initiative.status.toLowerCase()}` });
        }
        
        const tx = db.transaction(() => {
            // Update initiative status
            db.prepare("UPDATE initiatives SET status = 'Pending Approval', updated_at = CURRENT_TIMESTAMP WHERE id = ?").run(initiative_id);
            
            // Create approval request
            const id = crypto.randomUUID();
            db.prepare("INSERT INTO approval_requests (id, initiative_id, submitter_id, status) VALUES (?, ?, ?, 'Pending')").run(id, initiative_id, submitter_id);
            return id;
        });
        
        const approvalId = tx();
        
        res.status(201).json({ success: true, message: 'Approval requested', data: { id: approvalId } });
    } catch (err) {
        console.error('Error requesting approval:', err);
        res.status(500).json({ success: false, error: 'Internal Server Error' });
    }
});

// 8. POST /api/approvals/:id/resolve
app.post('/api/approvals/:id/resolve', (req, res) => {
    try {
        const { id } = req.params;
        const { action, notes, approver_id } = req.body;
        
        if (!['approve', 'reject'].includes(action)) {
            return res.status(400).json({ success: false, error: 'Invalid action. Use "approve" or "reject"' });
        }
        
        const approval = db.prepare('SELECT * FROM approval_requests WHERE id = ?').get(id);
        if (!approval) {
            return res.status(404).json({ success: false, error: 'Approval request not found' });
        }
        
        if (approval.status !== 'Pending') {
            return res.status(400).json({ success: false, error: 'Approval request is already resolved' });
        }
        
        const newApprovalStatus = action === 'approve' ? 'Approved' : 'Rejected';
        const newInitiativeStatus = action === 'approve' ? 'Approved' : 'In Progress';
        
        const tx = db.transaction(() => {
            // Update approval request
            db.prepare('UPDATE approval_requests SET status = ?, notes = ?, approver_id = ?, resolved_at = CURRENT_TIMESTAMP WHERE id = ?')
              .run(newApprovalStatus, notes || null, approver_id || null, id);
            
            // Update initiative status
            db.prepare('UPDATE initiatives SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?')
              .run(newInitiativeStatus, approval.initiative_id);
        });
        
        tx();
        
        res.json({ success: true, message: `Approval ${newApprovalStatus.toLowerCase()}` });
    } catch (err) {
        console.error('Error resolving approval:', err);
        res.status(500).json({ success: false, error: 'Internal Server Error' });
    }
});

// 9. GET /api/approvals (missing endpoint for frontend)
app.get('/api/approvals', (req, res) => {
    try {
        const approvals = db.prepare(`
            SELECT ar.*, i.title as initiative_title 
            FROM approval_requests ar
            JOIN initiatives i ON ar.initiative_id = i.id
            ORDER BY ar.created_at DESC
        `).all();
        res.json({ success: true, data: approvals });
    } catch (err) {
        console.error('Error fetching approvals:', err);
        res.status(500).json({ success: false, error: 'Internal Server Error' });
    }
});

// 10. GET /api/metrics/summary (missing endpoint for frontend)
app.get('/api/metrics/summary', (req, res) => {
    try {
        const summary = db.prepare(`
            SELECT 
                COUNT(*) as total_metrics,
                COUNT(DISTINCT name) as unique_metrics,
                SUM(CASE WHEN date_recorded >= date('now', '-7 days') THEN 1 ELSE 0 END) as recent_entries
            FROM metrics
        `).get();
        
        // Also get latest metric values
        const latest = db.prepare(`
            SELECT name, value, date_recorded
            FROM metrics
            WHERE id IN (SELECT MAX(id) FROM metrics GROUP BY name)
        `).all();
        
        res.json({ success: true, data: { summary, latest } });
    } catch (err) {
        console.error('Error fetching metrics summary:', err);
        res.status(500).json({ success: false, error: 'Internal Server Error' });
    }
});

// 11. POST /api/metrics
app.post('/api/metrics', (req, res) => {
    try {
        const { name, value, date_recorded } = req.body;
        
        if (!name || value === undefined || !date_recorded) {
            return res.status(400).json({ success: false, error: 'name, value, and date_recorded are required' });
        }
        
        const id = crypto.randomUUID();
        const stmt = db.prepare('INSERT INTO metrics (id, name, value, date_recorded) VALUES (?, ?, ?, ?)');
        stmt.run(id, name, value, date_recorded);
        
        res.status(201).json({ success: true, data: { id, name, value, date_recorded } });
    } catch (err) {
        console.error('Error saving metric:', err);
        res.status(500).json({ success: false, error: 'Internal Server Error' });
    }
});

// 12. GET /api/agents — Read all agent .md files
app.get('/api/agents', (req, res) => {
    try {
        const agentsDir = path.join(__dirname, '../../../agents');
        const growthAgentDir = path.join(__dirname, '../../agents');
        
        const agents = [];
        
        // Read from both agent directories
        [agentsDir, growthAgentDir].forEach(dir => {
            if (!fs.existsSync(dir)) return;
            const files = fs.readdirSync(dir).filter(f => f.endsWith('.md'));
            files.forEach(file => {
                const filePath = path.join(dir, file);
                const stats = fs.statSync(filePath);
                const content = fs.readFileSync(filePath, 'utf8');
                const lines = content.split('\n').filter(l => l.trim());
                const contentPreview = lines.slice(0, 3).join('\n');
                const name = file.replace('.md', '').replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
                agents.push({
                    name,
                    filename: file,
                    content_preview: contentPreview,
                    last_modified: stats.mtime.toISOString()
                });
            });
        });
        
        // Deduplicate by filename (growth-office versions take priority)
        const seen = new Set();
        const unique = [];
        for (const a of agents) {
            if (!seen.has(a.filename)) {
                seen.add(a.filename);
                unique.push(a);
            }
        }
        
        res.json({ success: true, data: unique, total: unique.length });
    } catch (err) {
        console.error('Error fetching agents:', err);
        res.status(500).json({ success: false, error: 'Internal Server Error' });
    }
});

// 13. GET /api/activity — Read outputs, daily log, session state
app.get('/api/activity', (req, res) => {
    try {
        const outputsDir = path.join(__dirname, '../../../outputs');
        const systemDir = path.join(__dirname, '../../../system');
        
        // Gather output files
        const outputs = [];
        if (fs.existsSync(outputsDir)) {
            const files = fs.readdirSync(outputsDir).filter(f => f.endsWith('.md'));
            files.forEach(file => {
                const filePath = path.join(outputsDir, file);
                const stats = fs.statSync(filePath);
                outputs.push({
                    filename: file,
                    size: stats.size,
                    last_modified: stats.mtime.toISOString()
                });
            });
            // Sort by last_modified descending
            outputs.sort((a, b) => new Date(b.last_modified) - new Date(a.last_modified));
        }
        
        // Read daily log
        let dailyLog = '';
        const dailyLogPath = path.join(systemDir, 'daily-log.md');
        if (fs.existsSync(dailyLogPath)) {
            dailyLog = fs.readFileSync(dailyLogPath, 'utf8');
        }
        
        // Read session handoff
        let sessionStatus = '';
        const sessionPath = path.join(systemDir, 'session-handover.md');
        if (fs.existsSync(sessionPath)) {
            sessionStatus = fs.readFileSync(sessionPath, 'utf8');
        }
        
        res.json({
            success: true,
            data: {
                outputs,
                daily_log: dailyLog,
                session_status: sessionStatus
            }
        });
    } catch (err) {
        console.error('Error fetching activity:', err);
        res.status(500).json({ success: false, error: 'Internal Server Error' });
    }
});

// ============================================================
// TASK QUEUE SYSTEM ENDPOINTS
// ============================================================

// 14. POST /api/tasks — create a task
app.post('/api/tasks', (req, res) => {
    try {
        const { from_agent, to_agent, task_title, task_brief, priority } = req.body;
        if (!from_agent || !to_agent || !task_title) {
            return res.status(400).json({ success: false, error: 'from_agent, to_agent, and task_title are required' });
        }
        const id = crypto.randomUUID();
        const validPriority = ['High', 'Medium', 'Low'].includes(priority) ? priority : 'Medium';
        const stmt = db.prepare('INSERT INTO agent_tasks (id, from_agent, to_agent, task_title, task_brief, priority) VALUES (?, ?, ?, ?, ?, ?)');
        stmt.run(id, from_agent, to_agent, task_title, task_brief || null, validPriority);
        res.status(201).json({ success: true, data: { id, from_agent, to_agent, task_title, task_brief, priority: validPriority, status: 'Pending' } });
    } catch (err) {
        console.error('Error creating task:', err);
        res.status(500).json({ success: false, error: 'Internal Server Error' });
    }
});

// 15. GET /api/tasks — get all tasks (filter by agent, status)
app.get('/api/tasks', (req, res) => {
    try {
        const { agent, status, to_agent } = req.query;
        let query = 'SELECT * FROM agent_tasks';
        const params = [];
        const conditions = [];
        if (agent) {
            conditions.push(' (from_agent = ? OR to_agent = ?)');
            params.push(agent, agent);
        }
        if (status) {
            conditions.push(' status = ?');
            params.push(status);
        }
        if (to_agent) {
            conditions.push(' to_agent = ?');
            params.push(to_agent);
        }
        if (conditions.length > 0) {
            query += ' WHERE' + conditions.join(' AND');
        }
        query += ' ORDER BY created_at DESC';
        const tasks = db.prepare(query).all(...params);
        res.json({ success: true, data: tasks, total: tasks.length });
    } catch (err) {
        console.error('Error fetching tasks:', err);
        res.status(500).json({ success: false, error: 'Internal Server Error' });
    }
});

// 16. GET /api/tasks/pending/:agent — get pending tasks for specific agent
app.get('/api/tasks/pending/:agent', (req, res) => {
    try {
        const tasks = db.prepare("SELECT * FROM agent_tasks WHERE to_agent = ? AND status IN ('Pending', 'In Progress') ORDER BY priority DESC, created_at ASC").all(req.params.agent);
        res.json({ success: true, data: tasks, total: tasks.length });
    } catch (err) {
        console.error('Error fetching pending tasks:', err);
        res.status(500).json({ success: false, error: 'Internal Server Error' });
    }
});

// 17. PATCH /api/tasks/:id/status — update task status
app.patch('/api/tasks/:id/status', (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;
        if (!status) {
            return res.status(400).json({ success: false, error: 'Status is required' });
        }
        const validStatuses = ['Pending', 'In Progress', 'Done', 'Blocked'];
        if (!validStatuses.includes(status)) {
            return res.status(400).json({ success: false, error: `Invalid status. Valid: ${validStatuses.join(', ')}` });
        }
        const task = db.prepare('SELECT * FROM agent_tasks WHERE id = ?').get(id);
        if (!task) {
            return res.status(404).json({ success: false, error: 'Task not found' });
        }
        let completedAt = null;
        if (status === 'Done') {
            completedAt = new Date().toISOString();
        }
        const stmt = db.prepare('UPDATE agent_tasks SET status = ?, completed_at = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?');
        stmt.run(status, completedAt, id);
        res.json({ success: true, message: 'Task status updated', data: { id, status, completed_at: completedAt } });
    } catch (err) {
        console.error('Error updating task status:', err);
        res.status(500).json({ success: false, error: 'Internal Server Error' });
    }
});

// 18. PATCH /api/tasks/:id/output — agent writes output
app.patch('/api/tasks/:id/output', (req, res) => {
    try {
        const { id } = req.params;
        const { output } = req.body;
        if (output === undefined) {
            return res.status(400).json({ success: false, error: 'output is required' });
        }
        const task = db.prepare('SELECT * FROM agent_tasks WHERE id = ?').get(id);
        if (!task) {
            return res.status(404).json({ success: false, error: 'Task not found' });
        }
        const stmt = db.prepare("UPDATE agent_tasks SET output = ?, status = 'Done', completed_at = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?");
        stmt.run(output, new Date().toISOString(), id);
        res.json({ success: true, message: 'Task output saved and status set to Done' });
    } catch (err) {
        console.error('Error saving task output:', err);
        res.status(500).json({ success: false, error: 'Internal Server Error' });
    }
});

// 19. POST /api/messages — agent sends a message
app.post('/api/messages', (req, res) => {
    try {
        const { from_agent, to_agent, message } = req.body;
        if (!from_agent || !to_agent || !message) {
            return res.status(400).json({ success: false, error: 'from_agent, to_agent, and message are required' });
        }
        const id = crypto.randomUUID();
        const stmt = db.prepare('INSERT INTO agent_messages (id, from_agent, to_agent, message) VALUES (?, ?, ?, ?)');
        stmt.run(id, from_agent, to_agent, message);
        res.status(201).json({ success: true, data: { id, from_agent, to_agent, message, read: 0 } });
    } catch (err) {
        console.error('Error sending message:', err);
        res.status(500).json({ success: false, error: 'Internal Server Error' });
    }
});

// 20. GET /api/messages/:agent — get messages for an agent
app.get('/api/messages/:agent', (req, res) => {
    try {
        const messages = db.prepare(
            'SELECT * FROM agent_messages WHERE from_agent = ? OR to_agent = ? ORDER BY created_at DESC'
        ).all(req.params.agent, req.params.agent);
        res.json({ success: true, data: messages, total: messages.length });
    } catch (err) {
        console.error('Error fetching messages:', err);
        res.status(500).json({ success: false, error: 'Internal Server Error' });
    }
});

// 21. GET /api/messages/thread/:from/:to — get conversation thread
app.get('/api/messages/thread/:from/:to', (req, res) => {
    try {
        const { from, to } = req.params;
        const messages = db.prepare(
            "SELECT * FROM agent_messages WHERE (from_agent = ? AND to_agent = ?) OR (from_agent = ? AND to_agent = ?) ORDER BY created_at ASC"
        ).all(from, to, to, from);
        
        // Mark messages as read when thread is fetched
        const stmt = db.prepare('UPDATE agent_messages SET read = 1 WHERE from_agent = ? AND to_agent = ? AND read = 0');
        stmt.run(to, from);
        
        res.json({ success: true, data: messages, total: messages.length });
    } catch (err) {
        console.error('Error fetching thread:', err);
        res.status(500).json({ success: false, error: 'Internal Server Error' });
    }
});

// 22. GET /api/messages — get ALL messages (no agent filter)
app.get('/api/messages', (req, res) => {
    try {
        const messages = db.prepare('SELECT * FROM agent_messages ORDER BY created_at DESC').all();
        res.json({ success: true, data: messages, total: messages.length });
    } catch (err) {
        console.error('Error fetching messages:', err);
        res.status(500).json({ success: false, error: 'Internal Server Error' });
    }
});

// 23. GET /api/logs — agent activity log feed
app.get('/api/logs', (req, res) => {
  try {
    const { agent, limit } = req.query;
    let query = 'SELECT * FROM agent_activity_log';
    const params = [];

    if (agent) {
      query += ' WHERE agent = ?';
      params.push(agent);
    }

    query += ' ORDER BY timestamp DESC';
    query += ' LIMIT ?';
    const maxLimit = Math.min(parseInt(limit) || 100, 500);
    params.push(maxLimit);

    const entries = db.prepare(query).all(...params);
    res.json({ success: true, data: entries, total: entries.length });
  } catch (err) {
    console.error('Error fetching activity logs:', err);
    res.status(500).json({ success: false, error: 'Internal Server Error' });
  }
});

// 24. GET /api/activity/file — read a specific file from outputs/
app.get('/api/activity/file', (req, res) => {
    try {
        const { name } = req.query;
        if (!name) {
            return res.status(400).json({ success: false, error: 'name query parameter is required' });
        }
        // Sanitize: prevent path traversal, only allow .md files from outputs/
        const sanitized = path.basename(name);
        if (!sanitized.endsWith('.md')) {
            return res.status(400).json({ success: false, error: 'Only .md files are supported' });
        }
        const outputsDir = path.join(__dirname, '../../../outputs');
        const filePath = path.join(outputsDir, sanitized);
        if (!fs.existsSync(filePath)) {
            return res.status(404).json({ success: false, error: 'File not found' });
        }
        const content = fs.readFileSync(filePath, 'utf8');
        const stats = fs.statSync(filePath);
        res.json({
            success: true,
            data: { filename: sanitized, content, size: stats.size, last_modified: stats.mtime.toISOString() }
        });
    } catch (err) {
        console.error('Error reading file:', err);
        res.status(500).json({ success: false, error: 'Internal Server Error' });
    }
});

// SPA fallback: serve index.html for all non-API, non-file routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../../frontend/dist/index.html'));
});

// Start the server
app.listen(PORT, async () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
