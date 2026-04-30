import React, { useState, useEffect, useCallback } from 'react';
import { getTasks, createTask, getAgents } from '../api';
import { OperationsBoardSkeleton } from '../components/LoadingSkeleton';

const statusConfig = {
  Pending: { title: '⏳ Pending', colorClass: 'kanban-column--pending', sort: 1 },
  'In Progress': { title: '▶ In Progress', colorClass: 'kanban-column--inprogress', sort: 2 },
  Done: { title: '✓ Done', colorClass: 'kanban-column--done', sort: 3 },
  Blocked: { title: '⚠ Blocked', colorClass: 'kanban-column--blocked', sort: 4 },
};

const priorityLevels = { High: 'high', Medium: 'med', Low: 'low' };

const agentColors = [
  'var(--accent-cyan)', 'var(--accent-teal)', 'var(--accent-purple)',
  'var(--accent-blue)', 'var(--accent-amber)', 'var(--accent-red)',
];

function getAgentColor(agent, idx) {
  return agentColors[idx % agentColors.length];
}

export default function OperationsBoard() {
  const [tasks, setTasks] = useState([]);
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', to_agent: '', task_brief: '', priority: 'Medium', from_agent: 'Jibon' });
  const [submitting, setSubmitting] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const fetchData = useCallback(async () => {
    try {
      const [tasksRes, agentsRes] = await Promise.all([
        getTasks(),
        getAgents(),
      ]);
      setTasks(tasksRes.data.data || []);
      setAgents(agentsRes.data.data || []);
      setLastUpdated(new Date().toLocaleTimeString());
      setError(null);
    } catch (err) {
      console.error('OperationsBoard fetch error:', err);
      setError('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 10000);
    return () => clearInterval(interval);
  }, [fetchData]);

  const agentNames = agents.map(a => a.name || a.filename?.replace('.md', '') || '').filter(Boolean);
  // Add some well-known agents if none loaded
  const knownAgents = ['Sara', 'Nova', 'Vega', 'Luna', 'Orion', 'Atlas', 'Zara', 'Nora', 'Mia', 'Lila', 'Rhea', 'Thalia', 'Iris', 'Athena', 'Clio', 'Selene', 'Dione', 'Apollo', 'Helix', 'Bifrost', 'Titan', 'Astra', 'Nix', 'Echo', 'Emma', 'Ava', 'CEO', 'PM', 'Backend Engineer', 'Frontend Engineer', 'QA Engineer'];
  const allAgentOptions = [...new Set([...agentNames, ...knownAgents])].sort();

  const handleCreateTask = async () => {
    if (!newTask.title.trim() || !newTask.to_agent) return;
    setSubmitting(true);
    try {
      await createTask({
        from_agent: newTask.from_agent || 'Jibon',
        to_agent: newTask.to_agent,
        task_title: newTask.title.trim(),
        task_brief: newTask.task_brief?.trim() || null,
        priority: newTask.priority || 'Medium',
      });
      setShowModal(false);
      setNewTask({ title: '', to_agent: '', task_brief: '', priority: 'Medium', from_agent: 'Jibon' });
      await fetchData();
    } catch (err) {
      console.error('Failed to create task:', err);
      setError('Failed to create task');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <OperationsBoardSkeleton />;
  }

  const filteredTasks = searchQuery
    ? tasks.filter(t => {
        const q = searchQuery.toLowerCase();
        return (t.task_title && t.task_title.toLowerCase().includes(q))
          || (t.to_agent && t.to_agent.toLowerCase().includes(q))
          || (t.status && t.status.toLowerCase().includes(q));
      })
    : tasks;

  const columns = Object.entries(statusConfig).map(([status, config]) => {
    const columnTasks = filteredTasks.filter(t => t.status === status);
    return {
      key: status,
      title: config.title,
      colorClass: config.colorClass,
      count: columnTasks.length,
      cards: columnTasks.map((t, i) => ({
        id: t.id,
        priority: priorityLevels[t.priority] || 'med',
        title: t.task_title,
        agent: t.to_agent,
        agentColor: getAgentColor(t.to_agent, i),
        cost: t.cost_usd ? `$${parseFloat(t.cost_usd).toFixed(4)}` : null,
        date: (() => {
          const diff = Date.now() - new Date(t.created_at).getTime();
          const mins = Math.floor(diff / 60000);
          if (mins < 1) return 'just now';
          if (mins < 60) return `${mins}m ago`;
          const hours = Math.floor(mins / 60);
          if (hours < 24) return `${hours}h ago`;
          return `${Math.floor(hours / 24)}d ago`;
        })(),
      })),
    };
  });

  columns.sort((a, b) => statusConfig[a.key].sort - statusConfig[b.key].sort);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '16px 20px 12px', gap: '12px' }}>
      {error && (
        <div className="error-toast" style={{ position: 'relative', transform: 'none', left: 'auto', top: 'auto' }}>
          {error}
        </div>
      )}
      <div className="section-header" style={{ flexShrink: 0 }}>
        <div className="section-header__left">
          <div>
            <div className="section-label">Task Management</div>
            <h1 className="section-header__title">Operations Board</h1>
          </div>
          <span className="section-header__count">{tasks.length} tasks</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {lastUpdated && <span className="update-timestamp">↻ {lastUpdated}</span>}
          <button className="section-header__btn" style={{ color: 'var(--accent-gold)', borderColor: 'var(--accent-gold)', padding: '8px 16px', fontWeight: '500' }}
            onClick={() => setShowModal(true)}>
            ✦ + New Task
          </button>
        </div>
      </div>
      <div className="search-bar-wrap" style={{ padding: '0', marginBottom: '8px', flexShrink: 0 }}>
        <div className="search-bar">
          <span className="search-bar__icon">🔍</span>
          <input className="search-bar__input" type="text" placeholder="Search tasks by title, agent, status..."
            value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} 
              style={{background:'none',border:'none',color:'var(--text-muted)',cursor:'pointer',fontSize:'14px'}}>✕</button>
          )}
        </div>
      </div>

      {tasks.length === 0 ? (
        <div className="empty-state" style={{ padding: '60px 20px' }}>
          <div style={{ fontSize: '36px', marginBottom: '12px' }}>📋</div>
          <div className="empty-state__title">No tasks yet</div>
          <div className="empty-state__sub">Create your first task using the gold button</div>
          <button className="section-header__btn section-header__btn--gold" style={{ marginTop: '12px', padding: '8px 20px' }}
            onClick={() => setShowModal(true)}>
            ✦ Create Task
          </button>
        </div>
      ) : (
        <div className="kanban-board">
          {columns.map((col, ci) => (
            <div key={col.key} className={`kanban-column ${col.colorClass}`} style={{ animationDelay: `${ci * 0.05}s` }}>
              <div className="kanban-column__header">
                <span>{col.title}</span>
                <span className="kanban-column__count">{col.count}</span>
              </div>
              <div className="kanban-column__body">
                {col.cards.map((card, i) => (
                  <div key={card.id} className="task-card" style={{ animationDelay: `${0.1 + i * 0.05}s` }}>
                    <div className="task-card__top">
                      <div className={`priority-dot priority-dot--${card.priority}`}></div>
                      <span className="task-card__title">{card.title}</span>
                    </div>
                    <div className="task-card__agent">
                      <div className="task-card__agent-avatar" style={{ background: card.agentColor, color: 'var(--bg-base)' }}>
                        {card.agent?.[0] || '?'}
                      </div>
                      <span className="task-card__agent-name">{card.agent}</span>
                      {card.cost && <span className="task-card__cost">{card.cost}</span>}
                      <span className="task-card__date">{card.date}</span>
                    </div>
                  </div>
                ))}
                {col.cards.length === 0 && (
                  <div className="empty-state" style={{ padding: '20px 0', fontSize: '11px', color: 'var(--text-disabled)' }}>
                    No tasks in this column
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* New Task Modal */}
      {showModal && (
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(0,0,0,0.6)', zIndex: 1000,
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }} onClick={() => setShowModal(false)}>
          <div style={{
            background: 'var(--bg-surface)', borderRadius: '10px',
            border: 'var(--border-thin)', width: '480px', maxHeight: '80vh',
            padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px'
          }} onClick={e => e.stopPropagation()}>
            <div className="section-header">
              <div>
                <div className="section-label">Task Creation</div>
                <h2 style={{ fontWeight: '500', fontSize: '18px', color: 'var(--text-primary)', margin: 0 }}>✦ New Task</h2>
              </div>
              <button className="panel-close" style={{ position: 'static' }} onClick={() => setShowModal(false)}>✕</button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <label style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: '4px', display: 'block' }}>Task Title *</label>
                <input className="command-bar__input" style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', border: 'var(--border-thin)', background: 'var(--bg-base)', fontFamily: 'var(--font)', fontSize: '13px', color: 'var(--text-primary)' }}
                  placeholder="e.g. Research top 50 enterprise leads"
                  value={newTask.title}
                  onChange={e => setNewTask({...newTask, title: e.target.value})}
                  autoFocus />
              </div>

              <div>
                <label style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: '4px', display: 'block' }}>Assign To *</label>
                <select className="command-bar__input" style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', border: 'var(--border-thin)', background: 'var(--bg-base)', fontFamily: 'var(--font)', fontSize: '13px', color: 'var(--text-primary)' }}
                  value={newTask.to_agent}
                  onChange={e => setNewTask({...newTask, to_agent: e.target.value})}>
                  <option value="">Select an agent...</option>
                  {allAgentOptions.map((name, i) => (
                    <option key={i} value={name}>{name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: '4px', display: 'block' }}>Task Brief</label>
                <textarea className="command-bar__input" style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', border: 'var(--border-thin)', background: 'var(--bg-base)', fontFamily: 'var(--font)', fontSize: '13px', color: 'var(--text-primary)', minHeight: '80px', resize: 'vertical' }}
                  placeholder="Provide details about what this task involves..."
                  value={newTask.task_brief}
                  onChange={e => setNewTask({...newTask, task_brief: e.target.value})} />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: '4px', display: 'block' }}>Priority</label>
                  <select className="command-bar__input" style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', border: 'var(--border-thin)', background: 'var(--bg-base)', fontFamily: 'var(--font)', fontSize: '13px', color: 'var(--text-primary)' }}
                    value={newTask.priority}
                    onChange={e => setNewTask({...newTask, priority: e.target.value})}>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: '4px', display: 'block' }}>From Agent</label>
                  <select className="command-bar__input" style={{ width: '100%', padding: '10px 12px', borderRadius: '6px', border: 'var(--border-thin)', background: 'var(--bg-base)', fontFamily: 'var(--font)', fontSize: '13px', color: 'var(--text-primary)' }}
                    value={newTask.from_agent}
                    onChange={e => setNewTask({...newTask, from_agent: e.target.value})}>
                    {allAgentOptions.map((name, i) => (
                      <option key={i} value={name}>{name}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', marginTop: '8px', borderTop: 'var(--border-thin)', paddingTop: '16px' }}>
              <button className="section-header__btn" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="section-header__btn" style={{ color: 'var(--accent-gold)', borderColor: 'var(--accent-gold)', padding: '8px 20px', fontWeight: '500' }}
                onClick={handleCreateTask}
                disabled={submitting || !newTask.title.trim() || !newTask.to_agent}>
                {submitting ? 'Creating...' : '✦ Create Task'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
