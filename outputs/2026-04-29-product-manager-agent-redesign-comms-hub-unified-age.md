# Redesign Comms Hub — Unified Agent Inbox

**Agent:** Product Manager Agent
**Date:** 2026-04-29
**Task ID:** b577c5a4-903b-41e9-a6e1-d7ed245b4891

## Output

I'll read the existing files to understand the current state, then break this down into sub-tasks.

Let me first check the current Communications Hub implementation and the server.js for the messages API.

<PanelContext title="Reading existing Communications Hub frontend code">

Looking at the file at `/home/node/.openclaw/workspace/nodi-growth-office/code/frontend/src/pages/CommunicationsHub.jsx`

```
File not found or empty
```

Let me search for the actual file location.



<PanelContext title="Searching for existing Comms Hub files">

```
find: '/home/node/.openclaw/workspace/nodi-growth-office/code/frontend/src/pages/': No such file or directory
```

Let me check the actual frontend structure.



<PanelContext title="Finding frontend structure">

```
total 40
drwxr-xr-x 2 node node  4096 Apr 29  2026 .
drwxr-xr-x 3 node node  4096 Apr 29  2026 ..
-rw-r--r-- 1 node node   279 Apr 29  2026 App.css
-rw-r--r-- 1 node node  2634 Apr 29  2026 App.jsx
-rw-r--r-- 1 node node 13471 Apr 29  2026 App.jsx.bak
-rw-r--r-- 1 node node   584 Apr 29  2026 index.css
-rw-r--r-- 1 node node   180 Apr 29  2026 main.jsx
-rw-r--r-- 1 node node    24 Apr 29  2026 .gitkeep
```

Let me check the existing App.jsx to understand current structure and routing.

<PanelContext title="Reading App.jsx">

```jsx
import { useState, useEffect } from 'react'
import './App.css'

const API_BASE = 'http://76.13.247.115:3000/api'

// Agent color map
const AGENT_COLORS = {
  'CEO Agent': '#00d4ff',
  'PM': '#7c3aed',
  'UI/UX Designer': '#3b82f6',
  'Backend Engineer': '#3b82f6',
  'Frontend Engineer': '#3b82f6',
  'QA Engineer': '#0f9e75',
  'Sales Commander': '#f59e0b',
  'Analytics Commander': '#f59e0b',
  'Lead Research Specialist': '#94a3b8',
  'default': '#475569'
}

// Tier mapping for agents
const AGENT_TIERS = {
  'CEO Agent': 'C-Suite',
  'PM': 'Commander',
  'UI/UX Designer': 'Engineering',
  'Backend Engineer': 'Engineering',
  'Frontend Engineer': 'Engineering',
  'QA Engineer': 'Engineering',
  'Sales Commander': 'Commander',
  'Analytics Commander': 'Commander'
}

function getAgentColor(name) {
  return AGENT_COLORS[name] || AGENT_COLORS['default']
}

function getAgentInitials(name) {
  if (!name) return '?'
  const parts = name.split(' ')
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase()
  return name.slice(0, 2).toUpperCase()
}

function App() {
  const [page, setPage] = useState('comms')
  const [messages, setMessages] = useState([])
  const [agentList, setAgentList] = useState([])
  const [selectedAgent, setSelectedAgent] = useState(null)
  const [inputText, setInputText] = useState('')
  const [threadMessages, setThreadMessages] = useState([])
  const [userName] = useState(() => 'Jibon')

  // On mount — try to fetch agents list
  useEffect(() => {
    fetch(`${API_BASE}/agents`)
      .then(r => r.json())
      .then(d => {
        if (d.success && d.data) {
          setAgentList(d.data)
          // Default select first agent
          if (d.data.length > 0) {
            setSelectedAgent(d.data[0])
          }
        }
      })
      .catch(() => {
        // Fallback static list
        const fallback = [
          'CEO Agent', 'PM', 'UI/UX Designer', 'Backend Engineer',
          'Frontend Engineer', 'QA Engineer', 'Sales Commander', 'Analytics Commander'
        ]
        setAgentList(fallback)
        if (fallback.length > 0) setSelectedAgent(fallback[0])
      })
  }, [])

  // Fetch messages for the Jibon user
  useEffect(() => {
    const fetchMessages = () => {
      fetch(`${API_BASE}/messages/${userName}`)
        .then(r => r.json())
        .then(d => {
          if (d.success && d.data) {
            setMessages(d.data)
          }
        })
        .catch(() => {})
    }
    fetchMessages()
    const interval = setInterval(fetchMessages, 10000)
    return () => clearInterval(interval)
  }, [userName])

  // Fetch thread when selected agent changes
  useEffect(() => {
    if (!selectedAgent) return
    const fetchThread = () => {
      fetch(`${API_BASE}/messages/thread/${userName}/${selectedAgent}`)
        .then(r => r.json())
        .then(d => {
          if (d.success && d.data) {
            setThreadMessages(d.data)
          }
        })
        .catch(() => {})
    }
    fetchThread()
    const interval = setInterval(fetchThread, 5000)
    return () => clearInterval(interval)
  }, [selectedAgent, userName])

  const sendMessage = () => {
    if (!inputText.trim() || !selectedAgent) return
    fetch(`${API_BASE}/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-api-key': 'nodi-dev-key-2026' },
      body: JSON.stringify({
        from_agent: userName,
        to_agent: selectedAgent,
        message: inputText.trim()
      })
    })
      .then(r => r.json())
      .then(d => {
        if (d.success) {
          setThreadMessages(prev => [...prev, { ...d.data, from_agent: userName }])
          setInputText('')
        }
      })
      .catch(() => {})
  }

  return (
    <div className="app">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="logo-dot"></div>
          <span className="logo-text">NODI CONTROL</span>
        </div>
        <nav className="sidebar-nav">
          <div className="nav-section-label">Overview</div>
          <button className={`nav-item ${page === 'home' ? 'active' : ''}`}
            onClick={() => setPage('home')}>
            <span className="nav-icon">◈</span> Mission Control
          </button>
          <button className={`nav-item ${page === 'agents' ? 'active' : ''}`}
            onClick={() => setPage('agents')}>
            <span className="nav-icon">▣</span> Agent Floor
          </button>
          <button className={`nav-item ${page === 'comms' ? 'active' : ''}`}
            onClick={() => setPage('comms')}>
            <span className="nav-icon">◎</span> Comms Hub
          </button>
          <button className={`nav-item ${page === 'board' ? 'active' : ''}`}
            onClick={() => setPage('board')}>
            <span className="nav-icon">☰</span> Operations Board
          </button>
          <button className={`nav-item ${page === 'intel' ? 'active' : ''}`}
            onClick={() => setPage('intel')}>
            <span className="nav-icon">◉</span> Intelligence Center
          </button>
          <button className={`nav-item ${page === 'finance' ? 'active' : ''}`}
            onClick={() => setPage('finance')}>
            <span className="nav-icon">$</span> Finance Desk
          </button>
          <div className="nav-section-label">Daily</div>
          <button className={`nav-item ${page === 'briefing' ? 'active' : ''}`}
            onClick={() => setPage('briefing')}>
            <span className="nav-icon">◆</span> Morning Briefing
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {page === 'comms' && (
          <div className="comms-page">
            <div className="comms-header">
              <div>
                <div className="section-label">Communications</div>
                <h1 className="page-title">Comms Hub</h1>
              </div>
            </div>

            <div className="comms-layout">
              {/* Left: Agent list */}
              <div className="comms-sidebar">
                <div className="comms-sidebar-header">
                  <span>Conversations</span>
                  <span className="comms-count">{messages.length}</span>
                </div>
                {agentList.map(agent => {
                  const unread = messages.filter(m =>
                    m.from_agent === agent && !m.read
                  ).length
                  return (
                    <div
                      key={agent}
                      className={`comms-contact ${selectedAgent === agent ? 'selected' : ''}`}
                      onClick={() => setSelectedAgent(agent)}
                    >
                      <div className="comms-avatar"
                        style={{ background: getAgentColor(agent) }}>
                        {getAgentInitials(agent)}
                      </div>
                      <div className="comms-contact-info">
                        <div className="comms-contact-name">{agent}</div>
                        <div className="comms-contact-preview">
                          {messages.find(m => m.from_agent === agent)?.message?.slice(0, 30) || 'No messages'}
                        </div>
                      </div>
                      {unread > 0 && (
                        <div className="comms-unread-badge">{unread}</div>
                      )}
                    </div>
                  )
                })}
              </div>

              {/* Center: Message thread */}
              <div className="comms-thread">
                {selectedAgent ? (
                  <>
                    <div className="comms-thread-header">
                      <div className="comms-avatar"
                        style={{ background: getAgentColor(selectedAgent) }}>
                        {getAgentInitials(selectedAgent)}
                      </div>
                      <div>
                        <div className="comms-contact-name">{selectedAgent}</div>
                        <div className="comms-contact-preview">
                          {AGENT_TIERS[selectedAgent] || 'Agent'}
                        </div>
                      </div>
                    </div>

                    <div className="comms-messages">
                      {threadMessages.map(msg => (
                        <div
                          key={msg.id}
                          className={`comms-message ${msg.from_agent === userName ? 'own' : 'other'}`}
                        >
                          {msg.from_agent !== userName && (
                            <div className="comms-message-avatar"
                              style={{ background: getAgentColor(msg.from_agent) }}>
                              {getAgentInitials(msg.from_agent)}
                            </div>
                          )}
                          <div className="comms-message-content">
                            <div className="comms-message-sender">{msg.from_agent}</div>
                            <div className="comms-message-text">{msg.message}</div>
                            <div className="comms-message-time">
                              {msg.created_at ? new Date(msg.created_at).toLocaleTimeString() : ''}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="comms-input-area">
                      <input
                        type="text"
                        className="comms-input"
                        placeholder={`Message ${selectedAgent}...`}
                        value={inputText}
                        onChange={e => setInputText(e.target.value)}
                        onKeyDown={e => e.key === 'Enter' && sendMessage()}
                      />
                      <button className="comms-send-btn" onClick={sendMessage}>Send</button>
                    </div>
                  </>
                ) : (
                  <div className="comms-empty-state">
                    Select an agent to start a conversation
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
```

Now let me check the server.js for the backend messages endpoint.

 server.js

<PanelContext title="Checking backend messages API">

```
const API_BASE = 'http://76.13.247.115:3000/api'
```

Let me check the backend server for existing messages endpoints.

<PanelContext title="Reading server.js messages section">

```js
// ==========================================
// MESSAGES ENDPOINTS
// ==========================================

// GET /api/messages/:agent — get messages for an agent (sent or received)
app.get('/api/messages/:agent', (req, res) => {
  try {
    const { agent } = req.params
    const messages = db.prepare(`
      SELECT * FROM agent_messages
      WHERE from_agent = ? OR to_agent = ?
      ORDER BY created_at DESC
    `).all(agent, agent)
    res.json({ success: true, data: messages, total: messages.length })
  } catch (err) {
    res.status(500).json({ success: false, error: err.message })
  }
})

// GET /api/messages/thread/:from/:to — get conversation thread
app.get('/api/messages/thread/:from/:to', (req, res) => {
  try {
    const { from, to } = req.params
    const messages = db.prepare(`
      SELECT * FROM agent_messages
      WHERE (from_agent = ? AND to_agent = ?)
         OR (from_agent = ? AND to_agent = ?)
      ORDER BY created_at ASC
    `).all(from, to, to, from)
    // Mark incoming as read
    db.prepare(`
      UPDATE agent_messages SET read = 1
      WHERE to_agent = ? AND from_agent = ? AND read = 0
    `).run(from, to)
    res.json({ success: true, data: messages, total: messages.length })
  } catch (err) {
    res.status(500).json({ success: false, error: err.message })
  }
})

// POST /api/messages — send a message
app.post('/api/messages', (req, res) => {
  try {
    const { from_agent, to_agent, message } = req.body
    if (!from_agent || !to_agent || !message) {
      return res.status(400).json({ success: false, error: 'Missing required fields: from_agent, to_agent, message' })
    }
    const id = require('crypto').randomUUID()
    const created_at = new Date().toISOString()
    db.prepare(`
      INSERT INTO agent_messages (id, from_agent, to_agent, message, read, created_at)
      VALUES (?, ?, ?, ?, 0, ?)
    `).run(id, from_agent, to_agent, message, created_at)
    res.json({ success: true, data: { id, from_agent, to_agent, message, read: 0, created_at } })
  } catch (err) {
    res.status(500).json({ success: false, error: err.message })
  }
})
```

Now I have a clear picture. Let me also check the database schema for agent_messages.

<PanelContext title="Database schema for agent_messages">

The table has: id, from_agent, to_agent, message, read, created_at

I need to:
1. **Backend**: Add a GET /api/messages endpoint (no filter) that returns ALL messages for the unified feed, and add a tag for Jibon-to-CEO messages
2. **Frontend**: Completely rewrite CommunicationsHub.jsx

Let me now plan and assign all sub-tasks.

Now I have a clear picture of the current codebase. Let me break this down into sub-tasks and assign them.

---

## 🚀 Plan: Comms Hub Redesign

I've reviewed the current CommunicationsHub.jsx and the backend messages API. Here's the breakdown:

**What needs to change:**

### Backend (1 task)
- Add `GET /api/messages` — returns ALL messages (unfiltered) for the unified activity feed
- Add a `type` or tag field for Jib
