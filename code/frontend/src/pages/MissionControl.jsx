import React, { useState, useEffect, useCallback, useRef } from 'react';
import { getAgents, getTasks, getAllMessages, getLogs } from '../api';
import { MissionControlSkeleton } from '../components/LoadingSkeleton';

// Color map for action types
const ACTION_COLORS = {
  started: '#00d4ff',
  completed: '#0f9e75',
  blocked: '#ef4444',
  message: '#7c3aed',
  searching: '#f59e0b',
};

function getRelativeTime(timestamp) {
  const diff = Date.now() - new Date(timestamp).getTime();
  const secs = Math.floor(diff / 1000);
  if (secs < 5) return 'now';
  if (secs < 60) return `${secs}s ago`;
  const mins = Math.floor(secs / 60);
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

function LogEntry({ entry }) {
  const color = ACTION_COLORS[entry.action_type] || '#94a3b8';
  return (
    <div className="feed-item" style={{ fontSize: '11px', padding: '7px 10px', fontFamily: 'var(--mono)', display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
      {/* Color indicator dot */}
      <div className="priority-dot" style={{ background: color, boxShadow: `0 0 5px ${color}44`, marginTop: '4px', flexShrink: 0, width: '7px', height: '7px' }} />
      {/* Agent initial circle */}
      <div style={{
        width: '18px', height: '18px', borderRadius: '50%',
        background: `${color}18`, color: color,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '9px', fontWeight: '600', flexShrink: '0', marginTop: '1px',
      }}>
        {entry.agent?.[0]?.toUpperCase() || '?'}
      </div>
      {/* Content */}
      <div style={{ flex: '1', minWidth: '0' }}>
        <div className="feed-item__header" style={{ flexWrap: 'wrap', gap: '5px' }}>
          <span className="feed-item__agent" style={{ fontSize: '11px' }}>{entry.agent}</span>
          <span className="status-pill" style={{
            fontSize: '9px', padding: '1px 5px',
            background: `${color}18`, color: color,
            textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: '500',
          }}>
            {entry.action_type}
          </span>
          <span className="feed-item__time" style={{ fontSize: '9px' }}>
            {getRelativeTime(entry.timestamp)}
          </span>
        </div>
        <div className="feed-item__detail" style={{ fontSize: '10px', color: '#94a3b8' }}>
          {entry.description}
        </div>
      </div>
    </div>
  );
}

export default function MissionControl() {
  const [agents, setAgents] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [messages, setMessages] = useState([]);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [timeStr, setTimeStr] = useState('');
  const logContainerRef = useRef(null);
  const prevLogLengthRef = useRef(0);

  useEffect(() => {
    const update = () => {
      const d = new Date();
      setTimeStr(d.toISOString().slice(11, 19) + ' UTC');
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  const fetchData = useCallback(async () => {
    try {
      const [agentsRes, tasksRes, msgsRes] = await Promise.all([
        getAgents(),
        getTasks(),
        getAllMessages(),
      ]);
      setAgents(agentsRes.data.data || []);
      setTasks(tasksRes.data.data || []);
      setMessages(msgsRes.data.data || []);
      setLastUpdated(new Date().toLocaleTimeString());
      setError(null);
    } catch (err) {
      console.error('MissionControl fetch error:', err);
      setError('Failed to load data');
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch logs every 3 seconds
  const fetchLogs = useCallback(async () => {
    try {
      const res = await getLogs({ limit: 50 });
      const newLogs = res.data.data || [];
      prevLogLengthRef.current = logs.length;
      setLogs(newLogs);
    } catch (err) {
      console.error('Log fetch error:', err);
    }
  }, [logs.length]);

  useEffect(() => {
    fetchData();
    fetchLogs();

    const dataInterval = setInterval(fetchData, 10000);
    const logInterval = setInterval(fetchLogs, 3000);

    return () => {
      clearInterval(dataInterval);
      clearInterval(logInterval);
    };
  }, [fetchData, fetchLogs]);

  // Auto-scroll to top (newest entries) when logs update
  useEffect(() => {
    if (logContainerRef.current && logs.length > 0) {
      logContainerRef.current.scrollTop = 0;
    }
  }, [logs]);

  // Update relative times every 10s
  const [, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick(t => t + 1), 10000);
    return () => clearInterval(id);
  }, []);

  if (loading) {
    return <MissionControlSkeleton />;
  }

  const activeTasks = tasks.filter(t => t.status === 'In Progress');
  const doneTodayCount = tasks.filter(t => {
    if (t.status !== 'Done' || !t.completed_at) return false;
    const d = new Date(t.completed_at);
    const today = new Date();
    return d.toDateString() === today.toDateString();
  }).length;
  const totalTodayMessages = messages.filter(m => {
    const d = new Date(m.created_at);
    const today = new Date();
    return d.toDateString() === today.toDateString();
  }).length;

  const metrics = [
    { label: 'Active Agents', value: String(agents.length), change: `↑ ${agents.length}`, changeText: 'total deployed', up: true },
    { label: 'Tasks Running', value: String(activeTasks.length), change: `↑ ${activeTasks.length}`, changeText: 'active now', up: true },
    { label: 'Msgs Today', value: String(totalTodayMessages), change: `↑ ${totalTodayMessages}`, changeText: 'today', up: true },
    { label: 'Tasks Done Today', value: String(doneTodayCount), change: `↑ ${doneTodayCount}`, changeText: 'completed', up: true },
  ];

  // Feed from messages
  const feed = messages.slice(0, 10).map(m => ({
    agent: m.from_agent,
    action: 'sent message',
    time: (() => {
      const diff = Date.now() - new Date(m.created_at).getTime();
      const mins = Math.floor(diff / 60000);
      if (mins < 1) return 'now';
      if (mins < 60) return `${mins}m`;
      return `${Math.floor(mins / 60)}h`;
    })(),
    detail: m.message.length > 80 ? m.message.slice(0, 80) + '...' : m.message,
    color: m.read ? 'var(--text-muted)' : 'var(--accent-cyan)',
  }));

  const detailClass = (color) => {
    if (color === 'var(--accent-red)') return 'feed-item__detail--red';
    if (color === 'var(--accent-amber)') return 'feed-item__detail--gold';
    return '';
  };

  // Generate network graph from agents (up to 9 nodes for SVG)
  const graphAgents = agents.slice(0, 9);
  const positions = [
    { cx: 120, cy: 40 }, { cx: 200, cy: 80 }, { cx: 300, cy: 60 },
    { cx: 400, cy: 100 }, { cx: 480, cy: 50 }, { cx: 80, cy: 140 },
    { cx: 200, cy: 160 }, { cx: 300, cy: 140 }, { cx: 480, cy: 180 },
  ];
  const colors = ['#00d4ff','#0f9e75','#7c3aed','#3b82f6','#f59e0b','#ef4444','#00d4ff','#0f9e75','#7c3aed'];

  return (
    <div className="shell-grid shell-grid--mc">
      {error && (
        <div style={{ position: 'absolute', top: '8px', left: '50%', transform: 'translateX(-50%)', background: 'var(--accent-red)', color: '#fff', padding: '6px 16px', borderRadius: '6px', fontSize: '12px', zIndex: 100 }}>
          {error}
        </div>
      )}
      <main className="main-view">
        <div className="section-header">
          <div className="section-header__left">
            <div>
              <div className="section-label">System Dashboard</div>
              <h1 className="section-header__title">Mission Control</h1>
            </div>
            <span className="section-header__count">Live</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {lastUpdated && <span className="update-timestamp">↻ {lastUpdated}</span>}
            <button className="section-header__btn section-header__btn--primary" onClick={fetchData}>⚡ Refresh</button>
          </div>
        </div>

        <div className="metrics-grid">
          {metrics.map((m, i) => (
            <div key={i} className="metric-card" style={{ animationDelay: `${0.05 + i * 0.05}s` }}>
              <div className="metric-card__label">{m.label}</div>
              <div className="metric-card__value">{m.value}</div>
              <div className="metric-card__sub">
                <span className={`metric-card__change ${m.up ? 'metric-card__change--up' : 'metric-card__change--down'}`}>{m.change}</span>
                {m.changeText}
              </div>
            </div>
          ))}
        </div>

        <div className="network-section">
          <div className="network-section__header">
            <div>
              <div className="network-section__label">Agent Network</div>
            </div>
            <span className="network-section__count">{agents.length} nodes · {messages.length} total messages</span>
          </div>
          <div className="network-svg-wrap">
            {graphAgents.length > 0 ? (
              <svg viewBox="0 0 600 240" xmlns="http://www.w3.org/2000/svg">
                {graphAgents.map((_, i) => {
                  const lines = [];
                  if (i < graphAgents.length - 1) {
                    lines.push(
                      <line key={`line-${i}`}
                        x1={positions[i]?.cx || 120} y1={positions[i]?.cy || 40}
                        x2={positions[i + 1]?.cx || 200} y2={positions[i + 1]?.cy || 80}
                        stroke="#1e2d4a" strokeWidth="1.5" className="agent-edge"
                        style={{ animationDelay: `${i * 0.3}s` }} />
                    );
                  }
                  return lines;
                })}
                {graphAgents.map((agent, i) => (
                  <circle key={`node-${i}`}
                    cx={positions[i]?.cx || 120} cy={positions[i]?.cy || 40} r="10"
                    fill="#0d1526" stroke={colors[i % colors.length]} strokeWidth="2"
                    className="agent-node" style={{ animationDelay: `${i * 0.3}s` }} />
                ))}
                {graphAgents.map((agent, i) => (
                  <text key={`label-${i}`}
                    x={positions[i]?.cx || 120}
                    y={(positions[i]?.cy || 40) - 14}
                    fill="#475569" fontSize="7"
                    fontFamily="Space Grotesk,system-ui,sans-serif"
                    textAnchor="middle">
                    {agent.name?.split(' ')[0] || agent.filename?.replace('.md','') || `Agent ${i+1}`}
                  </text>
                ))}
              </svg>
            ) : (
              <div className="empty-state" style={{ padding: '40px', fontSize: '13px' }}>
                <div className="empty-state__title">No agents deployed yet</div>
                <div className="empty-state__sub">The agent network will populate as agents are created</div>
                <button className="empty-state__action" onClick={fetchData}>↻ Refresh</button>
              </div>
            )}
          </div>
        </div>

        <div className="stats-bar">
          <div className="stat-item">
            <div className="stat-item__value">{agents.length > 0 ? '100%' : 'N/A'}</div>
            <div className="stat-item__label">{agents.length} Deployed</div>
          </div>
          <div className="stat-item">
            <div className="stat-item__value">{tasks.length}</div>
            <div className="stat-item__label">Total Tasks</div>
          </div>
          <div className="stat-item">
            <div className="stat-item__value">{totalTodayMessages}</div>
            <div className="stat-item__label">Msgs Today</div>
          </div>
          <div className="stat-item">
            <div className="stat-item__value">{doneTodayCount}</div>
            <div className="stat-item__label">Done Today</div>
          </div>
        </div>
      </main>

      <aside className="right-panel" style={{ padding: '14px', gap: '12px' }}>
        {/* LIVE ACTIVITY LOG */}
        <div className="panel-section" style={{ flex: '1', minHeight: '0', overflow: 'hidden' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div className="panel-label" style={{ marginBottom: 0 }}>Live Activity Log</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{
                width: '5px', height: '5px', borderRadius: '50%',
                background: '#0f9e75',
                animation: 'nodePulse 2s ease-in-out infinite',
              }} />
              <span style={{ fontFamily: 'var(--mono)', fontSize: '9px', color: '#475569' }}>
                {logs.length} entries
              </span>
            </div>
          </div>

          {/* Scrolling log container */}
          <div ref={logContainerRef} className="log-container">
            {logs.length === 0 ? (
              <div className="empty-state">
                <div>No activity yet</div>
                <button className="empty-state__action" onClick={fetchLogs}>↻ Refresh</button>
              </div>
            ) : (
              logs.map((entry) => (
                <LogEntry key={entry.id} entry={entry} />
              ))
            )}
          </div>
        </div>

        {/* Messaging Feed (condensed) */}
        <div className="feed-section">
          <div className="panel-label" style={{ marginBottom: '6px' }}>Recent Messages</div>
          {feed.length === 0 ? (
            <div className="empty-state" style={{ padding: '16px' }}>
              <div>No messages yet</div>
              <button className="empty-state__action" onClick={fetchData}>↻ Refresh</button>
            </div>
          ) : (
            <div className="feed-list">
              {feed.map((f, i) => (
                <div key={i} className="feed-item" style={{ animationDelay: `${0.4 + i * 0.1}s` }}>
                  <div className="feed-item__header">
                    <span className="feed-item__agent">{f.agent}</span>
                    <span className="feed-item__action">{f.action}</span>
                    <span className="feed-item__time">{f.time}</span>
                  </div>
                  <div className={`feed-item__detail ${detailClass(f.color)}`}>
                    {f.detail}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
