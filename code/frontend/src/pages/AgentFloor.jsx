import React, { useState, useEffect, useCallback, useRef } from 'react';
import { getAgents, getTasks, getAgentActivityLog, getAgentTasks, getAgentPerformance } from '../api';
import { AgentFloorSkeleton } from '../components/LoadingSkeleton';
import API from '../api';

const tierColors = {
  commander: 'var(--accent-cyan)',
  sales: 'var(--accent-teal)',
  research: 'var(--accent-purple)',
  engineering: 'var(--accent-blue)',
  support: 'var(--accent-amber)',
};

function inferTier(agentName) {
  const n = agentName.toLowerCase();
  if (['sara', 'jibon', 'ceo', 'pm'].some(k => n.includes(k))) return { tier: 'Commander', cls: 'tier-badge--commander' };
  if (['zara', 'nova', 'nora', 'mia', 'lila', 'emma', 'ava'].some(k => n.includes(k))) return { tier: 'Sales', cls: 'tier-badge--sales' };
  if (['vega', 'rhea', 'thalia', 'iris', 'athena', 'clio', 'selene', 'dione'].some(k => n.includes(k))) return { tier: 'Research', cls: 'tier-badge--research' };
  if (['orion', 'atlas', 'apollo', 'helix', 'bifrost', 'titan', 'engineer'].some(k => n.includes(k))) return { tier: 'Engineer', cls: 'tier-badge--engineer' };
  if (['luna', 'selene', 'astra', 'nix', 'echo'].some(k => n.includes(k))) return { tier: 'Support', cls: 'tier-badge--support' };
  return { tier: 'General', cls: 'tier-badge--general' };
}

export default function AgentFloor() {
  const [agents, setAgents] = useState([]);
  const [allTasks, setAllTasks] = useState([]);
  const [selectedAgentName, setSelectedAgentName] = useState(null);
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [agentStatus, setAgentStatus] = useState({});
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'hierarchy'
  const [searchQuery, setSearchQuery] = useState('');

  // Slide panel state & loading
  const [activeTab, setActiveTab] = useState('tasks');
  const [agentTasks, setAgentTasks] = useState([]);
  const [agentActivities, setAgentActivities] = useState([]);
  const [agentPerformance, setAgentPerformance] = useState(null);
  const [panelLoading, setPanelLoading] = useState(false);

  const fetchData = useCallback(async () => {
    try {
      const [agentsRes, tasksRes, statusRes] = await Promise.all([
        getAgents(),
        getTasks(),
        API.get('/agent-status').catch(() => ({ data: { data: [] } })),
      ]);
      setAgents(agentsRes.data.data || []);
      setAllTasks(tasksRes.data.data || []);
      // Build status map: agent_name → status object
      const statusMap = {};
      (statusRes.data?.data || []).forEach(s => {
        statusMap[s.agent_name] = s;
      });
      setAgentStatus(statusMap);
      setLastUpdated(new Date().toLocaleTimeString());
      setError(null);
    } catch (err) {
      console.error('AgentFloor fetch error:', err);
      setError('Failed to load agents');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000); // 5s poll for live status
    return () => clearInterval(interval);
  }, [fetchData]);

  const loadPanelData = useCallback(async (agentName) => {
    setPanelLoading(true);
    try {
      const [tasksRes, activityRes, perfRes] = await Promise.all([
        getAgentTasks(agentName),
        getAgentActivityLog(agentName),
        getAgentPerformance(agentName),
      ]);
      setAgentTasks(tasksRes.data.data || []);
      setAgentActivities(activityRes.data.data || []);
      setAgentPerformance(perfRes.data.data || null);
    } catch (err) {
      console.error('Failed to load panel data:', err);
      setAgentTasks([]);
      setAgentActivities([]);
      setAgentPerformance(null);
    } finally {
      setPanelLoading(false);
    }
  }, []);

  const selectAgent = (name) => {
    setSelectedAgentName(name);
    setActiveTab('tasks');
    loadPanelData(name);
  };

  // Commander hierarchy mapping (hardcoded from agent definition files)
  const hierarchy = {
    'CEO': ['Sales Commander', 'Content Commander', 'Analytics Commander', 'Growth Operations Commander', 'Outreach Commander', 'Product Manager', 'Chief Growth Officer', 'Chief Strategy Officer'],
    'Sales Commander': ['Lead Research', 'Intent Signal Hunter', 'Contact Enrichment', 'SDR', 'Appointment Setter', 'Closer', 'Objection Handler'],
    'Content Commander': ['Brand Voice Guardian', 'Humanization Reviewer', 'Content Repurposing'],
    'Analytics Commander': ['Analytics KPI Auditor', 'Data Cleanup', 'Monitoring', 'Resource Performance Controller'],
    'Growth Operations Commander': ['Monitoring', 'Resource Performance Controller'],
    'Outreach Commander': ['Cold Email', 'WhatsApp Outreach', 'LinkedIn Outreach', 'Facebook Outreach'],
    'Product Manager': ['Backend Engineer', 'Frontend Engineer', 'QA Engineer', 'UI/UX Designer'],
  };

  // Build agent data with task info
  const agentData = {};
  agents.forEach(a => {
    const agentName = a.name || a.filename?.replace('.md', '');
    if (!agentName) return;
    const agentTasks = allTasks.filter(t => {
      const toAgent = (t.to_agent || '').toLowerCase();
      return toAgent.includes(agentName.toLowerCase()) || agentName.toLowerCase().includes(toAgent);
    });
    const pendingTasks = agentTasks.filter(t => t.status === 'Pending');
    const blockedTasks = agentTasks.filter(t => t.status === 'Blocked');
    const inProgress = agentTasks.filter(t => t.status === 'In Progress');
    const doneTasks = agentTasks.filter(t => t.status === 'Done');

    // Use live agent_status from API as primary source
    const liveStatus = agentStatus[agentName];
    
    let status = 'Standby';
    let statusClass = 'status-pill--standby';
    let currentTaskTitle = null;
    
    if (liveStatus) {
      status = liveStatus.status || 'Standby';
      currentTaskTitle = liveStatus.current_task_title;
      if (status === 'Active') statusClass = 'status-pill--active';
      else if (status === 'Blocked') statusClass = 'status-pill--blocked';
      else if (status === 'Idle') statusClass = 'status-pill--standby';
    } else {
      // Fallback: derive from task data
      if (blockedTasks.length > 0) { status = 'Blocked'; statusClass = 'status-pill--blocked'; }
      else if (inProgress.length > 0) { status = 'Active'; statusClass = 'status-pill--active'; }
    }

    const { tier, cls } = inferTier(agentName);
    const colorKeys = Object.keys(tierColors);
    const colorIdx = agents.indexOf(a) % colorKeys.length;
    const avatarColor = tierColors[colorKeys[colorIdx]] || 'var(--accent-cyan)';

    // Get last activity
    const lastAction = currentTaskTitle || (
      pendingTasks.length > 0 ? 'Awaiting processing' :
      inProgress.length > 0 ? 'Currently working' :
      doneTasks.length > 0 ? `Completed ${doneTasks.length} tasks` :
      blockedTasks.length > 0 ? 'Blocked' : 'Idle'
    );

    agentData[agentName] = {
      name: agentName,
      tier,
      tierClass: cls,
      role: tier,
      status,
      statusClass,
      avatarColor,
      tasks: agentTasks,
      pendingCount: pendingTasks.length,
      blockedCount: blockedTasks.length,
      doneCount: doneTasks.length,
      inProgressCount: inProgress.length,
      lastAction,
      currentTaskTitle,
      totalTasks: agentTasks.length,
      isLiveActive: liveStatus?.status === 'Active',
    };
  });

  const agentKeys = Object.keys(agentData);

  // Fallback for agents not yet in API data (FIX 2)
  const getAgentOrDefault = (name) => {
    if (agentData[name]) return agentData[name];
    const { tier, cls } = inferTier(name);
    return {
      name,
      tier,
      tierClass: cls,
      role: tier,
      status: 'Standby',
      statusClass: 'status-pill--standby',
      avatarColor: 'var(--text-muted)',
      tasks: [],
      pendingCount: 0,
      blockedCount: 0,
      doneCount: 0,
      inProgressCount: 0,
      lastAction: 'Awaiting deployment',
      currentTaskTitle: null,
      totalTasks: 0,
      isLiveActive: false,
    };
  };

  const filteredAgentKeys = agentKeys.filter(key => {
    const a = agentData[key];
    if (filter === 'All') return true;
    if (filter === 'Active') return a.status === 'Active';
    if (filter === 'Standby') return a.status === 'Standby';
    if (filter === 'Blocked') return a.status === 'Blocked';
    if (filter === 'Commanders') return a.tier === 'Commander';
    return true;
  });

  const searchedAgentKeys = searchQuery
    ? filteredAgentKeys.filter(key => {
        const a = agentData[key];
        const q = searchQuery.toLowerCase();
        return a.name.toLowerCase().includes(q)
          || a.tier.toLowerCase().includes(q)
          || a.status.toLowerCase().includes(q)
          || (a.currentTaskTitle && a.currentTaskTitle.toLowerCase().includes(q));
      })
    : filteredAgentKeys;

  const cardClass = (a) => {
    let cls = 'agent-card';
    if (a.isLiveActive || a.status === 'Active') cls += ' agent-card--active agent-card--live';
    if (a.status === 'Blocked') cls += ' agent-card--blocked';
    if (selectedAgentName === a.name) cls += ' agent-card--selected';
    return cls;
  };

  const timeSince = (dateStr) => {
    if (!dateStr) return '';
    const diff = Date.now() - new Date(dateStr).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'just now';
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  if (loading) {
    return <AgentFloorSkeleton />;
  }

  const selectedAgent = selectedAgentName ? agentData[selectedAgentName] : null;

  return (
    <div className="shell-grid shell-grid--af">
      {error && (
        <div className="error-toast">
          {error}
        </div>
      )}
      <main className="main-view">
        <div className="section-header">
          <div className="section-header__left">
            <div>
              <div className="section-label">Workstations</div>
              <h1 className="section-header__title">Agent Floor</h1>
            </div>
            <span className="section-header__count">{agents.length} agents</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button className={`section-header__btn ${viewMode === 'hierarchy' ? 'section-header__btn--active' : ''}`}
              onClick={() => setViewMode(viewMode === 'grid' ? 'hierarchy' : 'grid')}
              style={viewMode === 'hierarchy' ? { borderColor: 'var(--accent-cyan)', color: 'var(--accent-cyan)' } : {}}>
              {viewMode === 'grid' ? '🏛 Hierarchy' : '🗂 Grid'}
            </button>
            {lastUpdated && <span style={{ fontSize: '10px', color: 'var(--text-muted)', fontFamily: 'var(--mono)' }}>↻ {lastUpdated}</span>}
          </div>
        </div>

        {agentKeys.length === 0 ? (
          <div className="empty-state" style={{ padding: '60px 20px' }}>
            <div style={{ fontSize: '36px', marginBottom: '4px' }}>🤖</div>
            <div className="empty-state__title">No agents deployed yet</div>
            <div className="empty-state__sub">Agent files will appear here once created in the agents/ directory</div>
            <button className="empty-state__action" onClick={fetchData}>↻ Refresh</button>
          </div>
        ) : (
          <div className="af-content" style={{display:'flex', flexDirection:'column', gap:'16px'}}>
            <div className="search-bar-wrap" style={{ padding: '0' }}>
              <div className="search-bar" style={{ marginBottom: '8px' }}>
                <span className="search-bar__icon">🔍</span>
                <input className="search-bar__input" type="text" placeholder="Search agents by name, status, tier..."
                  value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
                {searchQuery && (
                  <button onClick={() => setSearchQuery('')} 
                    style={{background:'none',border:'none',color:'var(--text-muted)',cursor:'pointer',fontSize:'14px'}}>✕</button>
                )}
              </div>
            </div>
            <div className="filter-tabs">
              {['All', 'Active', 'Standby', 'Blocked', 'Commanders'].map(f => (
                <button key={f} className={`filter-tab ${filter === f ? 'filter-tab--active' : ''}`}
                  onClick={() => setFilter(f)}>{f}</button>
              ))}
            </div>

            {viewMode === 'hierarchy' ? (
              <div className="hierarchy-view" style={{ display: 'flex', flexDirection: 'column', gap: '12px', padding: '8px 0' }}>
                {Object.entries(hierarchy).map(([commander, reports]) => {
                  const cmd = getAgentOrDefault(commander);
                  return (
                    <div key={commander} className="hierarchy-node" style={{
                      border: cmd.isLiveActive ? '1px solid rgba(15,158,117,.4)' : 'var(--border-thin)',
                      borderRadius: '8px',
                      background: 'var(--bg-surface)',
                      overflow: 'hidden',
                    }}>
                      {/* Commander row */}
                      <div className={`hierarchy-commander ${cmd.isLiveActive ? 'hierarchy-commander--live' : ''}`}
                        onClick={() => selectAgent(commander)}
                        style={{
                          display: 'flex', alignItems: 'center', gap: '10px',
                          padding: '10px 14px', cursor: 'pointer',
                          borderBottom: '0.5px solid var(--border-default)',
                          background: cmd.isLiveActive ? 'rgba(15,158,117,.04)' : 'var(--bg-base)',
                        }}>
                        <div style={{
                          width: '24px', height: '24px', borderRadius: '50%',
                          background: cmd.avatarColor, color: 'var(--bg-base)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: '11px', fontWeight: '500', flexShrink: 0,
                          boxShadow: cmd.isLiveActive ? '0 0 0 2px rgba(15,158,117,.3)' : 'none',
                        }}>{cmd.name[0]}</div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-primary)' }}>{cmd.name}</div>
                          <div style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>{cmd.tier} · {cmd.totalTasks} tasks</div>
                        </div>
                        <div className={`status-pill ${cmd.statusClass}`} style={{ fontSize: '9px', padding: '1px 6px' }}>{cmd.status}</div>
                        {cmd.currentTaskTitle && (
                          <div style={{ fontSize: '9px', color: 'var(--accent-amber)', fontFamily: 'var(--mono)', maxWidth: '200px', textAlign: 'right' }}>
                            {cmd.currentTaskTitle}
                          </div>
                        )}
                      </div>
                      {/* Reports */}
                      {reports.map(reportName => {
                        const rep = getAgentOrDefault(reportName);
                        return (
                          <div key={reportName} className="hierarchy-report"
                            onClick={() => selectAgent(reportName)}
                            style={{
                              display: 'flex', alignItems: 'center', gap: '10px',
                              padding: '8px 14px 8px 48px', cursor: 'pointer',
                              borderBottom: '0.5px solid var(--border-subtle)',
                              background: rep.isLiveActive ? 'rgba(15,158,117,.02)' : 'transparent',
                            }}>
                            <div style={{
                              width: '20px', height: '20px', borderRadius: '50%',
                              background: rep.avatarColor, color: 'var(--bg-base)',
                              display: 'flex', alignItems: 'center', justifyContent: 'center',
                              fontSize: '9px', fontWeight: '500', flexShrink: 0,
                              boxShadow: rep.isLiveActive ? '0 0 0 2px rgba(15,158,117,.3)' : 'none',
                              animation: rep.isLiveActive ? 'overrideGlow 500ms ease-in-out infinite alternate' : 'none',
                            }}>{rep.name[0]}</div>
                            <div style={{ flex: 1 }}>
                              <div style={{ fontSize: '12px', color: 'var(--text-primary)' }}>{rep.name}</div>
                              <div style={{ fontSize: '9px', color: 'var(--text-secondary)' }}>{rep.tier} · {rep.totalTasks} tasks</div>
                            </div>
                            <div className={`status-pill ${rep.statusClass}`} style={{ fontSize: '9px', padding: '1px 6px' }}>{rep.status}</div>
                            {rep.currentTaskTitle && (
                              <div style={{ fontSize: '9px', color: 'var(--accent-amber)', fontFamily: 'var(--mono)', maxWidth: '160px', textAlign: 'right' }}>
                                {rep.currentTaskTitle}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="agent-grid">
                {searchedAgentKeys.map((key, i) => {
                  const a = agentData[key];
                  return (
                    <div key={key} className={cardClass(a)}
                      onClick={() => selectAgent(key)}
                      style={{ animationDelay: `${0.05 + i * 0.05}s` }}>
                      <div className="agent-card__top">
                        <div className="agent-card__avatar" style={{
                          background: a.avatarColor,
                          color: 'var(--bg-base)',
                          boxShadow: a.isLiveActive ? '0 0 0 2px rgba(15,158,117,.4)' : 'none',
                        }}>{a.name[0]}</div>
                        <div className="agent-card__info">
                          <div className="agent-card__name">{a.name}</div>
                          <span className={`tier-badge ${a.tierClass}`}>{a.tier}</span>
                        </div>
                        <div className={`status-pill ${a.statusClass}`} style={{ fontSize: '9px', padding: '1px 6px' }}>{a.status}</div>
                      </div>
                      <div className="agent-card__task-label" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span>Status</span>
                        <div style={{ display: 'flex', gap: '4px', fontSize: '10px' }}>
                          {a.pendingCount > 0 && <span style={{ color: 'var(--accent-amber)' }}>⏳{a.pendingCount}</span>}
                          {a.blockedCount > 0 && <span style={{ color: 'var(--accent-red)' }}>⚠{a.blockedCount}</span>}
                          {a.doneCount > 0 && <span style={{ color: 'var(--accent-teal)' }}>✓{a.doneCount}</span>}
                        </div>
                      </div>
                      <div className="agent-card__task" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <span>{a.currentTaskTitle || a.lastAction}</span>
                        <span style={{ fontSize: '10px', color: 'var(--text-muted)', fontFamily: 'var(--mono)' }}>
                          {a.totalTasks} tasks
                        </span>
                      </div>
                      {a.isLiveActive && (
                        <div style={{ marginTop: '4px', display: 'flex', gap: '4px', alignItems: 'center' }}>
                          <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent-teal)', animation: 'nodePulse 1.5s ease-in-out infinite' }}></div>
                          <span style={{ fontSize: '10px', color: 'var(--accent-teal)' }}>Live</span>
                          {a.currentTaskTitle && <span style={{ fontSize: '9px', color: 'var(--accent-amber)', fontFamily: 'var(--mono)' }}>{a.currentTaskTitle}</span>}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
          )}
          </div>
        )}
      </main>

      <aside className={`slide-panel ${selectedAgent ? 'slide-panel--open' : ''}`} style={selectedAgent ? { gridArea: 'slidepanel' } : {}}>
        {selectedAgent && (
          <>
            <div style={{ position: 'relative' }}>
              <button className="panel-close" onClick={() => setSelectedAgentName(null)}>✕</button>
            </div>
            <div className="panel-hero">
              <div className="panel-hero__label">{selectedAgent.tier} — {selectedAgent.role}</div>
              <div className="panel-hero__value">{selectedAgent.name}</div>
              <div style={{ display: 'flex', gap: '8px', marginTop: '6px' }}>
                <span className={`status-pill ${selectedAgent.statusClass}`}>{selectedAgent.status}</span>
                <span className={`tier-badge ${selectedAgent.tierClass}`}>{selectedAgent.tier}</span>
              </div>
            </div>

            {/* Tabs */}
            <div style={{ display: 'flex', borderBottom: 'var(--border-thin)', marginBottom: '12px' }}>
              {[
                { key: 'tasks', label: 'Task History' },
                { key: 'activity', label: 'Activity Log' },
                { key: 'performance', label: 'Performance' },
                { key: 'definition', label: 'Definition' },
              ].map(tab => (
                <button key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  style={{
                    flex: 1, padding: '8px 4px', border: 'none', background: 'transparent',
                    color: activeTab === tab.key ? 'var(--accent-cyan)' : 'var(--text-muted)',
                    fontFamily: 'var(--font)', fontSize: '10px', textTransform: 'uppercase',
                    letterSpacing: '.05em', cursor: 'pointer', fontWeight: activeTab === tab.key ? '500' : '400',
                    borderBottom: activeTab === tab.key ? '1px solid var(--accent-cyan)' : '1px solid transparent',
                    transition: '150ms'
                  }}>{tab.label}</button>
              ))}
            </div>

            {panelLoading ? (
              <div style={{ textAlign: 'center', padding: '20px', color: 'var(--text-muted)', fontSize: '12px' }}>
                Loading...
              </div>
            ) : (
              <>
                {/* TAB 1: Task History */}
                {activeTab === 'tasks' && (
                  <div>
                    <div className="panel-label" style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>Tasks ({agentTasks.length})</span>
                    </div>
                    {agentTasks.length === 0 ? (
                      <div style={{ fontSize: '12px', color: 'var(--text-muted)', padding: '12px 0' }}>No tasks assigned</div>
                    ) : agentTasks.slice(0, 20).map((t, i) => (
                      <div key={t.id} className="panel-agent-row" style={{
                        flexDirection: 'column', alignItems: 'flex-start', gap: '2px',
                        padding: '8px 0', borderBottom: '0.5px solid var(--border-default)',
                        animation: `listEnter .2s ease-out ${i * 0.03}s both`
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', width: '100%' }}>
                          <div style={{
                            width: '6px', height: '6px', borderRadius: '50%', flexShrink: 0,
                            background: t.status === 'Done' ? 'var(--accent-teal)' : t.status === 'Blocked' ? 'var(--accent-red)' : t.status === 'In Progress' ? 'var(--accent-amber)' : 'var(--text-muted)'
                          }}></div>
                          <span style={{ fontSize: '12px', color: 'var(--text-primary)', flex: 1 }}>{t.task_title}</span>
                          <span style={{ fontSize: '9px', padding: '1px 4px', borderRadius: '3px', background: 'rgba(255,255,255,.05)', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>{t.priority}</span>
                        </div>
                        <div style={{ display: 'flex', gap: '12px', fontSize: '10px', color: 'var(--text-muted)', marginLeft: '14px' }}>
                          <span>{t.status}</span>
                          <span>from {t.from_agent}</span>
                          {t.cost_usd > 0 && <span style={{ color: 'var(--accent-amber)', fontFamily: 'var(--mono)' }}>${parseFloat(t.cost_usd).toFixed(4)}</span>}
                          {t.completed_at && <span>{timeSince(t.completed_at)}</span>}
                        </div>
                        {t.output && t.status === 'Done' && (
                          <div style={{ fontSize: '10px', color: 'var(--text-secondary)', marginLeft: '14px', marginTop: '2px', maxHeight: '40px', overflow: 'hidden', opacity: '0.7' }}>
                            {t.output.substring(0, 80)}{t.output.length > 80 ? '...' : ''}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* TAB 2: Activity Log */}
                {activeTab === 'activity' && (
                  <div>
                    <div className="panel-label">Recent Activity ({agentActivities.length})</div>
                    {agentActivities.length === 0 ? (
                      <div style={{ fontSize: '12px', color: 'var(--text-muted)', padding: '12px 0' }}>No activity recorded</div>
                    ) : agentActivities.map((log, i) => {
                      const actionColors = {
                        started: 'var(--accent-amber)',
                        completed: 'var(--accent-teal)',
                        blocked: 'var(--accent-red)',
                        message: 'var(--accent-cyan)',
                        searching: 'var(--accent-purple)',
                        cost: 'var(--accent-gold)',
                      };
                      const actionIcons = {
                        started: '▶',
                        completed: '✓',
                        blocked: '⚠',
                        message: '💬',
                        searching: '🔍',
                        cost: '💰',
                      };
                      return (
                        <div key={log.id} className="feed-item" style={{
                          padding: '6px 8px', marginBottom: '4px',
                          borderLeft: `2px solid ${actionColors[log.action_type] || 'var(--text-muted)'}`,
                          animation: `feedSlide .2s ease-out ${i * 0.03}s both`
                        }}>
                          <div className="feed-item__header">
                            <span className="feed-item__agent" style={{ fontSize: '11px' }}>{log.agent}</span>
                            <span className="feed-item__action" style={{
                              color: actionColors[log.action_type] || 'var(--text-muted)',
                              fontSize: '10px'
                            }}>
                              {actionIcons[log.action_type] || '•'} {log.action_type}
                            </span>
                            <span className="feed-item__time" style={{ fontSize: '9px' }}>{timeSince(log.timestamp)}</span>
                          </div>
                          <div className="feed-item__detail" style={{ fontSize: '10px' }}>{log.description}</div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* TAB 3: Performance */}
                {activeTab === 'performance' && (
                  <div>
                    <div className="panel-label">Performance Metrics</div>
                    {agentPerformance ? (
                      <>
                        <div className="metric-hero--panel" style={{ padding: '14px', borderRadius: '8px', border: 'var(--border-thin)', background: 'var(--bg-base)', marginBottom: '12px' }}>
                          <div className="slide-panel__metric">
                            <span className="slide-panel__metric-label">Tasks (This Week)</span>
                            <span className="slide-panel__metric-value" style={{ color: 'var(--accent-teal)' }}>{agentPerformance.week_completed}</span>
                          </div>
                          <div className="slide-panel__metric">
                            <span className="slide-panel__metric-label">Avg Completion Time</span>
                            <span className="slide-panel__metric-value">{agentPerformance.avg_completion_minutes ? `${agentPerformance.avg_completion_minutes} min` : '—'}</span>
                          </div>
                          <div className="slide-panel__metric">
                            <span className="slide-panel__metric-label">Total Cost</span>
                            <span className="slide-panel__metric-value" style={{ color: agentPerformance.total_cost > 0 ? 'var(--accent-amber)' : 'var(--text-muted)', fontFamily: 'var(--mono)' }}>
                              ${parseFloat(agentPerformance.total_cost).toFixed(4)}
                            </span>
                          </div>
                          <div className="slide-panel__metric">
                            <span className="slide-panel__metric-label">Total Tasks</span>
                            <span className="slide-panel__metric-value">{agentPerformance.total_tasks}</span>
                          </div>
                        </div>
                        {agentPerformance.status_breakdown && agentPerformance.status_breakdown.length > 0 && (
                          <div>
                            <div className="panel-label" style={{ marginTop: '8px' }}>Status Breakdown</div>
                            <div className="metric-hero--panel" style={{ padding: '14px', borderRadius: '8px', border: 'var(--border-thin)', background: 'var(--bg-base)' }}>
                              {agentPerformance.status_breakdown.map((s, i) => (
                                <div key={i} className="slide-panel__metric">
                                  <span className="slide-panel__metric-label">{s.status}</span>
                                  <span className="slide-panel__metric-value">{s.count}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </>
                    ) : (
                      <div style={{ fontSize: '12px', color: 'var(--text-muted)', padding: '12px 0' }}>No performance data available</div>
                    )}
                  </div>
                )}

                {/* TAB 4: Definition */}
                {activeTab === 'definition' && (
                  <div>
                    <div className="panel-label">Agent Definition</div>
                    <div className="metric-hero--panel" style={{ padding: '14px', borderRadius: '8px', border: 'var(--border-thin)', background: 'var(--bg-base)' }}>
                      <div className="slide-panel__metric">
                        <span className="slide-panel__metric-label">Name</span>
                        <span className="slide-panel__metric-value">{selectedAgent.name}</span>
                      </div>
                      <div className="slide-panel__metric">
                        <span className="slide-panel__metric-label">Tier</span>
                        <span className="slide-panel__metric-value" style={{ color: selectedAgent.avatarColor }}>{selectedAgent.tier}</span>
                      </div>
                      <div className="slide-panel__metric">
                        <span className="slide-panel__metric-label">Status</span>
                        <span className="status-pill" className={`status-pill ${selectedAgent.statusClass}`}>{selectedAgent.status}</span>
                      </div>
                    </div>
                    <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '12px', padding: '12px', borderRadius: '6px', border: 'var(--border-thin)', background: 'var(--bg-base)', lineHeight: '1.6' }}>
                      <strong style={{ color: 'var(--text-primary)' }}>{selectedAgent.name}</strong> is a {selectedAgent.tier.toLowerCase()}-tier agent in the Nodi AI Control Room.
                      Currently {selectedAgent.status === 'Active' ? 'handling active tasks' : selectedAgent.status === 'Blocked' ? 'has blocked tasks needing attention' : 'available for assignment'}.
                      <br /><br />
                      Assigned tasks: {selectedAgent.totalTasks}
                      {selectedAgent.pendingCount > 0 && <> · Pending: {selectedAgent.pendingCount}</>}
                      {selectedAgent.inProgressCount > 0 && <> · In Progress: {selectedAgent.inProgressCount}</>}
                      {selectedAgent.doneCount > 0 && <> · Completed: {selectedAgent.doneCount}</>}
                      {selectedAgent.blockedCount > 0 && <> · Blocked: {selectedAgent.blockedCount}</>}
                    </div>
                  </div>
                )}
              </>
            )}
          </>
        )}
      </aside>
    </div>
  );
}
