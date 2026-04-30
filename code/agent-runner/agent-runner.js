#!/usr/bin/env node

/**
 * Agent Runner Service
 * Standalone Node.js service that runs 24/7, checks for pending tasks,
 * and executes them via DeepSeek API.
 *
 * Managed via PM2: pm2 start agent-runner.js --name agent-runner
 */

// ─── Configuration ───────────────────────────────────────────────
const DEEPSEEK_API_KEY = process.env.DEEPSEEK_API_KEY;
if (!DEEPSEEK_API_KEY) {
  console.error('[AGENT-RUNNER] FATAL: DEEPSEEK_API_KEY environment variable not set');
  process.exit(1);
}

const AGENTS_PATH = '/home/node/.openclaw/workspace/nodi-growth-office/agents/';
const DB_PATH = '/home/node/.openclaw/workspace/nodi-growth-office/code/backend/db.sqlite';
const BETTER_SQLITE3_PATH = '/home/node/.openclaw/workspace/nodi-growth-office/code/backend/node_modules/better-sqlite3';
const CHECK_INTERVAL = 60000; // 60 seconds
const MODEL = 'deepseek-v4-flash';
const DEEPSEEK_API_URL = 'https://api.deepseek.com/chat/completions';

// ─── Imports ──────────────────────────────────────────────────────
const fs = require('fs');
const path = require('path');

// ─── Database Connection ─────────────────────────────────────────
let Database;
try {
  Database = require(BETTER_SQLITE3_PATH);
} catch (err) {
  console.error('[AGENT-RUNNER] FATAL: Cannot load better-sqlite3 from', BETTER_SQLITE3_PATH, err.message);
  process.exit(1);
}

let db;
try {
  db = new Database(DB_PATH);
  // Enable WAL mode for better concurrent access
  db.pragma('journal_mode = WAL');
  console.log('[AGENT-RUNNER] Connected to database at', DB_PATH);
} catch (err) {
  console.error('[AGENT-RUNNER] FATAL: Cannot open database', DB_PATH, err.message);
  process.exit(1);
}

// ─── Agent File Matching ──────────────────────────────────────────

/**
 * Normalize an agent name to a kebab-case filename.
 * E.g. "Lead Research Specialist" → "lead-research-specialist"
 *       "Backend Engineer" → "backend-engineer"
 */
function nameToKebab(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

/**
 * Find the agent .md file for a given agent name.
 * Tries exact kebab match first, then kebab + '-agent' suffix.
 * Returns { filePath, agentSlug } or null.
 */
function findAgentFile(agentName) {
  const kebab = nameToKebab(agentName);

  // List all .md files in the agents directory
  let files;
  try {
    files = fs.readdirSync(AGENTS_PATH);
  } catch (err) {
    console.error('[AGENT-RUNNER] Cannot read agents directory:', err.message);
    return null;
  }

  const mdFiles = files.filter(f => f.endsWith('.md'));

  // Try exact match
  const exact = mdFiles.find(f => f.toLowerCase() === `${kebab}.md`);
  if (exact) {
    return { filePath: path.join(AGENTS_PATH, exact), agentSlug: kebab };
  }

  // Try with -agent suffix
  const withAgent = mdFiles.find(f => f.toLowerCase() === `${kebab}-agent.md`);
  if (withAgent) {
    return { filePath: path.join(AGENTS_PATH, withAgent), agentSlug: kebab };
  }

  // Try case-insensitive fuzzy match
  const fuzzy = mdFiles.find(f => f.toLowerCase().replace('.md', '') === kebab);
  if (fuzzy) {
    return { filePath: path.join(AGENTS_PATH, fuzzy), agentSlug: kebab };
  }

  // Try fuzzy with -agent
  const fuzzyAgent = mdFiles.find(f => f.toLowerCase().replace('.md', '') === `${kebab}-agent`);
  if (fuzzyAgent) {
    return { filePath: path.join(AGENTS_PATH, fuzzyAgent), agentSlug: kebab };
  }

  console.warn(`[AGENT-RUNNER] No agent file found for "${agentName}" (kebab: ${kebab})`);
  return null;
}

/**
 * Extract a display name from the agent .md file (first heading or role purpose line).
 * Falls back to the kebab slug.
 */
function extractAgentName(filePath, fallbackName) {
  try {
    const content = fs.readFileSync(filePath, 'utf-8');
    // Try to find a title like "# Agent Name" or "## Role:"
    const titleMatch = content.match(/^#+\s*(.+)$/m);
    if (titleMatch) {
      return titleMatch[1].trim();
    }
    // Try first non-empty line
    const firstLine = content.split('\n').find(l => l.trim().length > 0);
    if (firstLine) {
      return firstLine.trim().replace(/^[#\s=]+/, '').trim();
    }
  } catch (err) {
    console.warn(`[AGENT-RUNNER] Could not read agent file for name extraction: ${err.message}`);
  }
  return fallbackName;
}

// ─── File Injection ───────────────────────────────────────────────

/**
 * Check if the task brief mentions reading/analyzing files, and if so,
 * inject the content of all .md files from the outputs/ directory.
 */
function injectReferenceFiles(taskBrief) {
  const keywords = ['analyze', 'analysis', 'outputs', 'files', 'read', 'review', 'score', 'report', 'scan', 'check'];
  const lowerBrief = taskBrief.toLowerCase();
  const matchesKeyword = keywords.some(kw => {
    // Match whole word using word boundary check
    const regex = new RegExp(`\\b${kw}\\b`, 'i');
    return regex.test(lowerBrief);
  });

  if (!matchesKeyword) {
    return taskBrief;
  }

  const outputsDir = '/home/node/.openclaw/workspace/nodi-growth-office/outputs/';
  try {
    const files = fs.readdirSync(outputsDir)
      .filter(f => f.endsWith('.md'))
      .sort()
      .map(f => path.join(outputsDir, f));

    if (files.length === 0) {
      console.log('[FILE-INJECTION] Keyword matched but no .md files found in outputs/');
      return taskBrief;
    }

    let referenceContent = '\n\n## Reference Files\n\n';
    for (const file of files) {
      try {
        const content = fs.readFileSync(file, 'utf-8');
        const fileName = path.basename(file);
        referenceContent += `### ${fileName}\n\n${content}\n\n---\n\n`;
      } catch (err) {
        console.warn(`[FILE-INJECTION] Could not read ${file}: ${err.message}`);
      }
    }

    console.log(`[FILE-INJECTION] Injected ${files.length} reference file(s) into prompt`);
    return taskBrief + referenceContent;
  } catch (err) {
    console.error(`[FILE-INJECTION] Error scanning outputs/ directory: ${err.message}`);
    return taskBrief;
  }
}

// ─── Auto File Save ───────────────────────────────────────────────

/**
 * Save agent output as a .md file in the outputs/ directory.
 */
function saveAgentOutput(task, output) {
  const today = new Date().toISOString().slice(0, 10);
  const agentSlug = nameToKebab(task.to_agent);
  const titleSlug = (task.task_title || 'untitled')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .substring(0, 30);

  const fileName = `${today}-${agentSlug}-${titleSlug}.md`;
  const outputsDir = '/home/node/.openclaw/workspace/nodi-growth-office/outputs/';
  const filePath = path.join(outputsDir, fileName);

  const content = `# ${task.task_title}\n\n**Agent:** ${task.to_agent}\n**Date:** ${today}\n**Task ID:** ${task.id}\n\n## Output\n\n${output}\n`;

  try {
    fs.writeFileSync(filePath, content, 'utf-8');
    console.log(`[AUTO-SAVE] Saved output to ${fileName}`);
    writeLog(task.to_agent, 'file_saved', `Output saved to ${fileName}`, task.id, { filename: fileName, path: filePath });
  } catch (err) {
    console.error(`[AUTO-SAVE] Failed to save output: ${err.message}`);
  }
}

// ─── DeepSeek API Call ────────────────────────────────────────────

async function callDeepSeek(agentPrompt, taskBrief) {
  const body = {
    model: MODEL,
    messages: [
      { role: 'system', content: agentPrompt },
      { role: 'user', content: taskBrief }
    ],
    max_tokens: 4096
  };

  const response = await fetch(DEEPSEEK_API_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${DEEPSEEK_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(body)
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`DeepSeek API returned ${response.status}: ${errorText}`);
  }

  const data = await response.json();
  const content = data.choices?.[0]?.message?.content;
  if (!content) {
    throw new Error('DeepSeek API returned empty response');
  }
  // Extract token usage and cost
  const usage = data.usage || {};
  const promptTokens = usage.prompt_tokens || 0;
  const completionTokens = usage.completion_tokens || 0;
  // V4 Flash: input $0.14/1M, output $0.28/1M
  const inputCost = (promptTokens / 1000000) * 0.14;
  const outputCost = (completionTokens / 1000000) * 0.28;
  const totalCost = inputCost + outputCost;
  return { content, promptTokens, completionTokens, totalCost: parseFloat(totalCost.toFixed(6)) };
}

// ─── Task Processing ──────────────────────────────────────────────

/**
 * Generate a unique ID.
 */
function generateId() {
  const crypto = require('crypto');
  return crypto.randomUUID
    ? crypto.randomUUID()
    : 'msg_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7);
}

/**
 * Write an entry to the agent_activity_log table.
 */
function writeLog(agent, actionType, description, taskId, metadata) {
  try {
    const id = generateId();
    const timestamp = new Date().toISOString();
    const metaStr = metadata ? JSON.stringify(metadata) : null;
    db.prepare(
      'INSERT INTO agent_activity_log (id, timestamp, agent, action_type, description, task_id, metadata) VALUES (?, ?, ?, ?, ?, ?, ?)'
    ).run(id, timestamp, agent, actionType, description, taskId || null, metaStr);
    console.log(`[ACTIVITY-LOG] ${agent} | ${actionType} | ${description}`);
  } catch (err) {
    console.error(`[ACTIVITY-LOG] Failed to write log: ${err.message}`);
  }
}

/**
 * Process a single pending task.
 */
async function processTask(task) {
  const taskId = task.id;
  const agentName = task.to_agent;
  const brief = task.task_brief || task.task_title || 'Execute the assigned task.';

  console.log(`[AGENT-RUNNER] Processing task ${taskId}: "${task.task_title}" → agent: ${agentName}`);

  // 1. Mark as In Progress
  const updateProgress = db.prepare(
    'UPDATE agent_tasks SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?'
  );
  updateProgress.run('In Progress', taskId);
  console.log(`[AGENT-RUNNER] Task ${taskId} → In Progress`);
  writeLog(agentName, 'started', `Started task: ${task.task_title}`, taskId);

  // 2. Find agent file and build system prompt
  const agentFile = findAgentFile(agentName);
  if (!agentFile) {
    console.error(`[AGENT-RUNNER] No agent file found for "${agentName}". Marking task as Blocked.`);
    const updateBlocked = db.prepare(
      'UPDATE agent_tasks SET status = ?, output = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?'
    );
    updateBlocked.run('Blocked', `No agent file found for "${agentName}"`, taskId);
    writeLog(agentName, 'blocked', `Task blocked: No agent file found for "${agentName}"`, taskId, { error: `No agent file found for "${agentName}"` });
    return;
  }

  let agentPrompt;
  try {
    agentPrompt = fs.readFileSync(agentFile.filePath, 'utf-8');
    console.log(`[AGENT-RUNNER] Loaded agent prompt from ${agentFile.filePath}`);
  } catch (err) {
    console.error(`[AGENT-RUNNER] Cannot read agent file: ${err.message}. Marking task as Blocked.`);
    const updateBlocked = db.prepare(
      'UPDATE agent_tasks SET status = ?, output = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?'
    );
    updateBlocked.run('Blocked', `Cannot read agent file: ${err.message}`, taskId);
    writeLog(agentName, 'blocked', `Task blocked: Cannot read agent file: ${err.message}`, taskId, { error: err.message });
    return;
  }

  // 3. Call DeepSeek API
  let result;
  let output;
  let promptTokens = 0;
  let completionTokens = 0;
  let costUsd = 0;
  try {
    writeLog(agentName, 'searching', 'Calling DeepSeek API', taskId);
    console.log(`[AGENT-RUNNER] Calling DeepSeek API (model: ${MODEL})...`);
    // Inject reference files if the brief mentions reading outputs
    const enhancedBrief = injectReferenceFiles(brief);
    result = await callDeepSeek(agentPrompt, enhancedBrief);
    output = result.content;
    promptTokens = result.promptTokens || 0;
    completionTokens = result.completionTokens || 0;
    costUsd = result.totalCost || 0;
    console.log(`[AGENT-RUNNER] DeepSeek API response received (${output.length} chars, ${promptTokens}+${completionTokens}=${promptTokens+completionTokens} tokens, $${costUsd})`);
    writeLog(agentName, 'completed', `Response received: ${output.length} chars, cost: $${costUsd}`, taskId, { chars: output.length, tokens: promptTokens + completionTokens, cost: costUsd });
    // Log cost to activity log
    if (costUsd > 0) {
      writeLog(agentName, 'cost', `Token cost: $${costUsd} (${promptTokens}+${completionTokens} tokens)`, taskId, { prompt_tokens: promptTokens, completion_tokens: completionTokens, cost_usd: costUsd });
    }
  } catch (err) {
    console.error(`[AGENT-RUNNER] DeepSeek API call failed for task ${taskId}: ${err.message}`);
    const updateBlocked = db.prepare(
      'UPDATE agent_tasks SET status = ?, output = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?'
    );
    updateBlocked.run('Blocked', `API Error: ${err.message}`, taskId);
    writeLog(agentName, 'blocked', `Task blocked: API Error: ${err.message}`, taskId, { error: err.message });
    return;
  }

  // 4. Auto-save output to outputs/ as .md file
  saveAgentOutput(task, output);

  // 5. Save output with cost data and mark as Done
  const timestamp = new Date().toISOString();
  const updateDone = db.prepare(
    'UPDATE agent_tasks SET status = ?, output = ?, prompt_tokens = ?, completion_tokens = ?, cost_usd = ?, updated_at = CURRENT_TIMESTAMP, completed_at = ? WHERE id = ?'
  );
  updateDone.run('Done', output, promptTokens, completionTokens, costUsd, timestamp, taskId);
  console.log(`[AGENT-RUNNER] Task ${taskId} → Done (cost: $${costUsd})`);
  writeLog(agentName, 'completed', `Task done: ${task.task_title}`, taskId);

  // 5a. Update agent_status to Standby
  setAgentStandby();

  // 6. Create agent_message
  const summary = output.length > 200
    ? output.substring(0, 200) + '...'
    : output;

  const messageId = generateId();
  const insertMsg = db.prepare(
    'INSERT INTO agent_messages (id, from_agent, to_agent, message, read, created_at) VALUES (?, ?, ?, ?, 0, ?)'
  );
  insertMsg.run(messageId, agentName, task.from_agent, summary, timestamp);
  console.log(`[AGENT-RUNNER] Message created: "${agentName}" → "${task.from_agent}"`);
  writeLog(agentName, 'message', `Sent message to ${task.from_agent}`, taskId, { to: task.from_agent });
}

// ─── Main Loop ────────────────────────────────────────────────────

async function checkForPendingTasks() {
  try {
    const pendingTasks = db.prepare(
      'SELECT * FROM agent_tasks WHERE status = ? ORDER BY priority DESC, created_at ASC'
    ).all('Pending');

    if (pendingTasks.length === 0) {
      console.log(`[AGENT-RUNNER] No pending tasks found (${new Date().toISOString()})`);
      return;
    }

    console.log(`[AGENT-RUNNER] Found ${pendingTasks.length} pending task(s)`);

    // Process tasks sequentially to avoid DB race conditions
    for (const task of pendingTasks) {
      await processTask(task);
    }
  } catch (err) {
    console.error(`[AGENT-RUNNER] Error in check cycle:`, err.message);
    if (err.stack) {
      console.error(err.stack);
    }
  }
}

// ─── Morning Briefing Auto-Send (TASK G) ───────────────────────

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN || '8615063208:AAFuHYHCeZ-qdIlyrgoGTGfsoq3lu7CXu7g';
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID || '6591852872';

async function sendTelegramMessage(text) {
  const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: TELEGRAM_CHAT_ID,
      text,
      parse_mode: 'Markdown'
    })
  });
  return response.json();
}

async function sendMorningBriefing() {
  try {
    const today = new Date().toISOString().slice(0, 10);

    // Check if already sent today
    const alreadySent = db.prepare('SELECT * FROM morning_briefing_log WHERE date = ?').get(today);
    if (alreadySent) {
      console.log(`[BRIEFING] Already sent for ${today}, skipping`);
      return;
    }

    console.log(`[BRIEFING] Building morning briefing for ${today}...`);

    // Query tasks done overnight
    const yesterday = new Date(Date.now() - 86400000).toISOString();
    const tasksDoneOvernight = db.prepare(
      "SELECT COUNT(*) as count FROM agent_tasks WHERE status = 'Done' AND completed_at >= ?"
    ).get(yesterday);
    const tasksCompleted = tasksDoneOvernight?.count || 0;

    // Query pending tasks
    const pendingTasks = db.prepare(
      "SELECT COUNT(*) as count FROM agent_tasks WHERE status IN ('Pending', 'In Progress')"
    ).get();
    const pendingCount = pendingTasks?.count || 0;

    // Query blocked tasks
    const blockedTasks = db.prepare(
      "SELECT COUNT(*) as count FROM agent_tasks WHERE status = 'Blocked'"
    ).get();
    const blockedCount = blockedTasks?.count || 0;

    // Query new prospects
    const newProspects = db.prepare('SELECT COUNT(*) as count FROM prospects').get();
    const prospectCount = newProspects?.count || 0;

    // Query new responses
    const newResponses = db.prepare(
      'SELECT COUNT(*) as count FROM prospect_responses WHERE handled = 0'
    ).get();
    const unhandledResponses = newResponses?.count || 0;

    // Query pipeline stats
    const pipelineData = db.prepare('SELECT stage, COUNT(*) as count FROM prospects GROUP BY stage').all();
    const pipelineSummary = pipelineData
      .filter(p => ['contacted', 'qualified', 'proposal', 'negotiation'].includes(p.stage))
      .map(p => `  \u2022 ${p.stage}: ${p.count}`)
      .join('\n');

    // Build briefing message
    const greeting = getGreeting();
    const briefing = [
      `\ud83c\udf05 *Morning Briefing — ${today}*`,
      '',
      greeting,
      '',
      `*\ud83d\udcca Overnight Summary*`,
      `  \u2705 Tasks completed overnight: ${tasksCompleted}`,
      `  \u23f3 Pending tasks: ${pendingCount}`,
      `  \ud83d\udeab Blocked tasks: ${blockedCount}`,
      '',
      `*\ud83d\udc65 Prospects*`,
      `  Total prospects: ${prospectCount}`,
      `  Unhandled responses: ${unhandledResponses}`,
      '',
      `*\ud83d\udd2e Pipeline*`,
      pipelineSummary || '  No active pipeline stages',
      '',
      '---',
      `_Nodi AI Control Room — auto-generated briefing_`
    ].join('\n');

    console.log(`[BRIEFING] Sending briefing to Telegram...`);
    const result = await sendTelegramMessage(briefing);

    // Log to database
    const id = generateId();
    db.prepare(
      'INSERT INTO morning_briefing_log (id, date, sent_at, message) VALUES (?, ?, ?, ?)'
    ).run(id, today, new Date().toISOString(), briefing);

    // Log to activity log
    writeLog('System', 'message', `Morning briefing sent for ${today}`, null, { type: 'briefing' });

    console.log(`[BRIEFING] Morning briefing sent successfully for ${today}`);
    return result;
  } catch (err) {
    console.error(`[BRIEFING] Failed to send briefing:`, err.message);
    writeLog('System', 'blocked', `Failed to send morning briefing: ${err.message}`, null, { type: 'briefing_error' });
  }
}

function getGreeting() {
  const hour = new Date().getUTCHours();
  if (hour < 12) return 'Good morning, Jibon! Here is your daily briefing.';
  if (hour < 17) return 'Good afternoon, Jibon! Here is your briefing.';
  return 'Good evening, Jibon! Here is your briefing.';
}

async function checkMorningBriefing() {
  const now = new Date();
  const hours = now.getUTCHours();
  const minutes = now.getUTCMinutes();

  // Check around 8:00 AM UTC (allow \u00b110 min window)
  if (hours === 8 && minutes >= 0 && minutes <= 10) {
    await sendMorningBriefing();
  }
}

// ─── Approval Workflow via Telegram (TASK H) ───────────────────

/**
 * Send an approval request to Telegram with Approve/Reject buttons
 */
async function sendTelegramApproval(title, description, approvalId) {
  const text = `\ud83d\udccb *Approval Request*\n*${title}*\n${description || 'No description provided.'}\n\nRequest ID: \`${approvalId}\``;
  const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
  const body = {
    chat_id: TELEGRAM_CHAT_ID,
    text,
    parse_mode: 'Markdown',
    reply_markup: {
      inline_keyboard: [
        [
          { text: '\u2705 Approve', callback_data: `approve:${approvalId}` },
          { text: '\u274c Reject', callback_data: `reject:${approvalId}` }
        ]
      ]
    }
  };
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  const data = await response.json();
  if (data.ok && data.result?.message_id) {
    db.prepare('UPDATE approval_requests_v2 SET telegram_message_id = ? WHERE id = ?')
      .run(data.result.message_id, approvalId);
  }
  return data;
}

/**
 * requestJibonApproval - sends approval request to Jibon via Telegram
 */
async function requestJibonApproval(title, description, requester) {
  try {
    const id = generateId();
    db.prepare(
      'INSERT INTO approval_requests_v2 (id, title, description, requester, status) VALUES (?, ?, ?, ?, ?)'
    ).run(id, title, description || null, requester || 'System', 'pending');

    writeLog(requester || 'System', 'message', `Approval requested: ${title}`, id, { type: 'approval_v2' });

    await sendTelegramApproval(title, description, id);
    console.log(`[APPROVAL] Approval request sent: ${title} (${id})`);

    return { id, status: 'pending' };
  } catch (err) {
    console.error(`[APPROVAL] Failed to send approval request:`, err.message);
    writeLog('System', 'blocked', `Failed to send approval: ${err.message}`, null, { type: 'approval_error' });
    return null;
  }
}

// ─── Startup ──────────────────────────────────────────────────────

console.log('═══════════════════════════════════════════════');
console.log('  Agent Runner Service v1.0');
console.log(`  Started: ${new Date().toISOString()}`);
console.log(`  Interval: ${CHECK_INTERVAL}ms`);
console.log(`  Model: ${MODEL}`);
console.log(`  Agents: ${AGENTS_PATH}`);
console.log(`  DB: ${DB_PATH}`);
console.log('═══════════════════════════════════════════════');

// Do an immediate check on startup
checkForPendingTasks()
  .then(() => {
    console.log(`[AGENT-RUNNER] Initial check complete. Next check in ${CHECK_INTERVAL / 1000}s.`);
  })
  .catch(err => {
    console.error('[AGENT-RUNNER] Initial check failed:', err.message);
  });

// Set up the recurring check interval
const intervalHandle = setInterval(checkForPendingTasks, CHECK_INTERVAL);

// Morning briefing check every 60 seconds (checks if it's 8:00 UTC)
const briefingInterval = setInterval(checkMorningBriefing, 60000);

// Graceful shutdown
function shutdown(signal) {
  console.log(`\n[AGENT-RUNNER] Received ${signal}. Shutting down gracefully...`);
  clearInterval(intervalHandle);
  clearInterval(briefingInterval);
  if (db) {
    try { db.close(); } catch (e) { /* ignore */ }
  }
  console.log('[AGENT-RUNNER] Shutdown complete.');
  process.exit(0);
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGHUP', () => shutdown('SIGHUP'));

// Export for use by other modules
module.exports = { requestJibonApproval, sendMorningBriefing };
