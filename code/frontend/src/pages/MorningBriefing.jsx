import React, { useState, useEffect, useCallback } from 'react';
import { getTasks, getAgents } from '../api';
import { MorningBriefingSkeleton } from '../components/LoadingSkeleton';

export default function MorningBriefing() {
  const [dismissed, setDismissed] = useState(() => {
    return localStorage.getItem('morning-briefing-dismissed') === 'true';
  });
  const [dateStr, setDateStr] = useState('');
  const [tasks, setTasks] = useState([]);
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const d = new Date();
    const opts = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    setDateStr(d.toLocaleDateString('en-US', opts));
  }, []);

  const fetchData = useCallback(async () => {
    try {
      const [tasksRes, agentsRes] = await Promise.all([
        getTasks(),
        getAgents(),
      ]);
      setTasks(tasksRes.data.data || []);
      setAgents(agentsRes.data.data || []);
      setError(null);
    } catch (err) {
      console.error('MorningBriefing fetch error:', err);
      setError('Failed to load briefing data');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleDismiss = () => {
    setDismissed(true);
    localStorage.setItem('morning-briefing-dismissed', 'true');
  };

  // Today's activity
  const today = new Date().toDateString();
  const doneToday = tasks.filter(t => {
    if (t.status !== 'Done' || !t.completed_at) return false;
    return new Date(t.completed_at).toDateString() === today;
  });
  const pendingTasks = tasks.filter(t => t.status === 'Pending');
  const blockedTasks = tasks.filter(t => t.status === 'Blocked');
  const inProgressTasks = tasks.filter(t => t.status === 'In Progress');

  // Group overnight activity by to_agent
  const overnightActivity = {};
  doneToday.forEach(t => {
    const agentName = t.to_agent || 'Unknown';
    if (!overnightActivity[agentName]) {
      overnightActivity[agentName] = { name: agentName, tasks: [] };
    }
    overnightActivity[agentName].tasks.push(t);
  });

  const overnightList = Object.values(overnightActivity);

  // Group replies received (pending tasks from others)
  const repliesReceived = pendingTasks.filter(t => {
    const from = (t.from_agent || '').toLowerCase();
    return !['jibon', 'ceo'].includes(from);
  }).slice(0, 5);

  if (dismissed) {
    return (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-base)' }}>
        <div style={{ textAlign: 'center', animation: 'fadeInUp .3s ease-out' }}>
          <div style={{ fontSize: '48px', marginBottom: '12px' }}>🚀</div>
          <div style={{ fontWeight: '500', fontSize: '24px', color: 'var(--text-primary)', marginBottom: '8px' }}>Control Room is Live</div>
          <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginBottom: '24px' }}>All systems nominal. Your agents are working.</div>
          <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
            <div><div style={{ fontFamily: 'var(--mono)', fontSize: '20px', color: 'var(--accent-cyan)' }}>{agents.length}</div><div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Agents</div></div>
            <div><div style={{ fontFamily: 'var(--mono)', fontSize: '20px', color: 'var(--accent-teal)' }}>{tasks.length}</div><div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Tasks</div></div>
            <div><div style={{ fontFamily: 'var(--mono)', fontSize: '20px', color: 'var(--accent-amber)' }}>{doneToday.length}</div><div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Done Today</div></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="briefing-screen">
      <div className="briefing-pulse"></div>
      <div className="briefing-pulse" style={{ width: '80px', height: '80px', top: '-40px', right: '-20px', borderColor: 'rgba(240,180,41,.04)', animationDelay: '1.5s' }}></div>

      <div className="briefing-content" id="briefingContent">
        {error && (
          <div className="error-toast" style={{ position: 'relative', transform: 'none', left: 'auto', top: 'auto', background: 'rgba(239,68,68,.15)', color: 'var(--accent-red)' }}>
            {error}
          </div>
        )}
        {loading ? (
          <MorningBriefingSkeleton />
        ) : (
          <>
            <div className="briefing-head">
              <div className="briefing-date">{dateStr}</div>
              <div className="briefing-greeting">
                Good morning, <span className="briefing-greeting__highlight">Jibon</span>
              </div>
              <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>Your control room is ready. Here's what happened while you were away.</div>
            </div>

            <div className="briefing-cards">
              <div className="briefing-card" style={{ animationDelay: '.15s' }}>
                <div className="briefing-card__header">
                  <span className="briefing-card__icon">🌙</span>
                  <span className="briefing-card__title">Overnight Activity</span>
                </div>
                <div className="briefing-card__items">
                  {overnightList.length === 0 ? (
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)', padding: '4px 0' }}>No completed tasks today</div>
                  ) : overnightList.slice(0, 5).map((a, i) => (
                    <div key={i} className="briefing-card__item">
                      <div className="briefing-card__item-dot" style={{ background: 'var(--accent-cyan)' }}></div>
                      <span className="briefing-card__item-name">{a.name}</span>
                      <span className="briefing-card__item-desc">completed {a.tasks.length} tasks</span>
                    </div>
                  ))}
                </div>
                <div className="briefing-card__sub">
                  <span className="briefing-card__highlight--teal">{doneToday.length}</span> tasks done today · <span className="briefing-card__highlight--cyan">{tasks.length}</span> total tasks
                </div>
              </div>

              <div className="briefing-card" style={{ animationDelay: '.22s' }}>
                <div className="briefing-card__header">
                  <span className="briefing-card__icon">📬</span>
                  <span className="briefing-card__title">Pending Tasks</span>
                </div>
                <div className="briefing-card__count" style={{ color: 'var(--accent-cyan)' }}>{pendingTasks.length}</div>
                <div className="briefing-card__items">
                  {pendingTasks.length === 0 ? (
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)', padding: '4px 0' }}>No pending tasks</div>
                  ) : repliesReceived.slice(0, 5).map((t, i) => (
                    <div key={t.id} className="briefing-card__item">
                      <div className="briefing-card__item-dot" style={{ background: 'var(--accent-teal)' }}></div>
                      <span className="briefing-card__item-name">{t.from_agent}</span>
                      <span className="briefing-card__item-desc">{t.task_title?.slice(0, 35) || '...'}</span>
                    </div>
                  ))}
                </div>
                <div className="briefing-card__sub">
                  <span className="briefing-card__highlight--teal">{inProgressTasks.length}</span> in progress · {pendingTasks.length} queued
                </div>
              </div>

              <div className="briefing-card briefing-card--full" style={{ animationDelay: '.3s' }}>
                <div className="briefing-card__header">
                  <span className="briefing-card__icon">⚡</span>
                  <span className="briefing-card__title">Decisions Needed</span>
                </div>
                <div className="briefing-card__items">
                  {pendingTasks.length === 0 ? (
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)', padding: '8px 0' }}>No decisions required right now</div>
                  ) : pendingTasks.slice(0, 5).map((t, i) => (
                    <React.Fragment key={t.id}>
                      <div className="briefing-card__item" style={i > 0 ? { marginTop: '4px' } : {}}>
                        <div className="briefing-card__item-dot" style={{ background: t.priority === 'High' ? 'var(--accent-red)' : t.priority === 'Medium' ? 'var(--accent-amber)' : 'var(--accent-teal)' }}></div>
                        <span style={{ fontSize: '12px', color: 'var(--text-primary)', fontWeight: '500' }}>{t.task_title}</span>
                        <span style={{ marginLeft: 'auto', fontSize: '10px', color: t.priority === 'High' ? 'var(--accent-red)' : t.priority === 'Medium' ? 'var(--accent-amber)' : 'var(--accent-teal)', fontFamily: 'var(--mono)' }}>{t.priority}</span>
                      </div>
                      <div style={{ fontSize: '11px', color: 'var(--text-muted)', margin: '-2px 0 0 13px' }}>
                        Assigned to {t.to_agent} · {t.task_brief?.slice(0, 50) || 'No brief'}
                      </div>
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {blockedTasks.length > 0 && (
                <div className="briefing-card briefing-card--full" style={{ animationDelay: '.38s' }}>
                  <div className="briefing-card__header">
                    <span className="briefing-card__icon">⚠</span>
                    <span className="briefing-card__title">Blockers</span>
                  </div>
                  <div className="briefing-card__items">
                    {blockedTasks.map((t, i) => (
                      <div key={t.id} className="briefing-card__item">
                        <div className="briefing-card__item-dot" style={{ background: 'var(--accent-red)' }}></div>
                        <span style={{ fontSize: '12px', color: 'var(--text-primary)', fontWeight: '500' }}>{t.task_title}</span>
                        <span style={{ marginLeft: 'auto', fontSize: '10px', color: 'var(--accent-red)', fontFamily: 'var(--mono)' }}>BLOCKED</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="briefing-dismiss">
              <button className="briefing-dismiss__btn" onClick={handleDismiss}>Start Your Day →</button>
              <div className="briefing-dismiss__sub">
                {agents.length} agents ready · {tasks.length} tasks queued · {pendingTasks.length} pending
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
