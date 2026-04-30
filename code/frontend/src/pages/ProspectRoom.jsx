import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { ProspectRoomSkeleton } from '../components/LoadingSkeleton';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: { 'Content-Type': 'application/json', 'x-api-key': 'nodi-dev-key-2026' },
});

export default function ProspectRoom() {
  const [prospects, setProspects] = useState([]);
  const [activeProspect, setActiveProspect] = useState(null);
  const [responses, setResponses] = useState([]);
  const [overrideMode, setOverrideMode] = useState(false);
  const [cmdText, setCmdText] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sending, setSending] = useState(false);
  const [pipeline, setPipeline] = useState(null);

  const fetchData = useCallback(async () => {
    try {
      const [prospectsRes, pipeRes] = await Promise.all([
        API.get('/prospects'),
        API.get('/prospects/pipeline'),
      ]);
      setProspects(prospectsRes.data.data || []);
      setPipeline(pipeRes.data.data || null);
      setError(null);
    } catch (err) {
      console.error('ProspectRoom fetch error:', err);
      // Try to get from agent messages as fallback
      setError('Could not load prospects from API');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 10000);
    return () => clearInterval(interval);
  }, [fetchData]);

  const loadResponses = useCallback(async (prospectId) => {
    try {
      const res = await API.get(`/responses?prospect_id=${prospectId}`);
      setResponses(res.data.data || []);
    } catch (err) {
      console.error('Failed to load responses:', err);
      setResponses([]);
    }
  }, []);

  const selectProspect = async (prospect) => {
    setActiveProspect(prospect);
    setOverrideMode(!!prospect.override_mode);
    setCmdText('');
    await loadResponses(prospect.id);
  };

  const toggleOverride = async () => {
    if (!activeProspect) return;
    const newMode = !overrideMode;
    try {
      await API.patch(`/prospects/${activeProspect.id}/override`, { override_mode: newMode ? 1 : 0 });
      setOverrideMode(newMode);
      setActiveProspect(prev => ({ ...prev, override_mode: newMode ? 1 : 0 }));
    } catch (err) {
      console.error('Failed to toggle override:', err);
    }
  };

  const handleSend = async () => {
    if (!cmdText.trim() || !activeProspect) return;
    setSending(true);
    try {
      if (overrideMode) {
        // Send as Jibon human reply
        await API.post(`/prospects/${activeProspect.id}/human-reply`, { message: cmdText.trim() });
        setOverrideMode(false);
        setActiveProspect(prev => ({ ...prev, override_mode: 0 }));
      } else {
        // Send as AI reply
        await API.post(`/prospects/${activeProspect.id}/reply`, { message: cmdText.trim() });
      }
      setCmdText('');
      // Refresh responses
      await loadResponses(activeProspect.id);
      await fetchData();
    } catch (err) {
      console.error('Failed to send:', err);
    } finally {
      setSending(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const getStageColor = (stage) => {
    const colors = {
      new: 'var(--accent-cyan)',
      contacted: 'var(--accent-blue)',
      qualified: 'var(--accent-teal)',
      proposal: 'var(--accent-purple)',
      negotiation: 'var(--accent-amber)',
      closed: 'var(--accent-teal)',
      lost: 'var(--accent-red)',
    };
    return colors[stage] || 'var(--text-muted)';
  };

  const getLeadScoreColor = (score) => {
    if (score >= 70) return 'var(--accent-teal)';
    if (score >= 40) return 'var(--accent-amber)';
    return 'var(--accent-red)';
  };

  if (loading) {
    return <ProspectRoomSkeleton />;
  }

  return (
    <div className={`shell-grid shell-grid--pr ${overrideMode ? 'override-active' : ''}`} style={{ height: '100%' }}>
      {error && (
        <div style={{ position: 'absolute', top: '8px', left: '50%', transform: 'translateX(-50%)', background: 'rgba(239,68,68,.9)', color: '#fff', padding: '6px 16px', borderRadius: '6px', fontSize: '12px', zIndex: 100 }}>
          {error}
        </div>
      )}
      <main className="main-viewport" style={{ gridArea: 'main', overflowY: 'auto', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div className="section-header">
          <div className="section-header__left">
            <div>
              <div className="section-label">Real-Time Conversations</div>
              <h1 className="section-header__title">Prospect Room</h1>
            </div>
            <span className="section-header__count">{prospects.length} prospects</span>
          </div>
          <div className="section-header__controls">
            <button className={`section-header__btn ${overrideMode ? 'section-header__btn--active' : ''}`} onClick={toggleOverride}
              style={overrideMode ? { borderColor: 'var(--accent-gold)', color: 'var(--accent-gold)' } : {}}>
              ✦ {overrideMode ? 'Override Active' : 'Override Mode'}
            </button>
            <button className="section-header__btn section-header__btn--primary" onClick={() => { fetchData(); if (activeProspect) loadResponses(activeProspect.id); }}>↻ Refresh</button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '16px', flex: '1', minHeight: '0' }}>
          {/* LEFT - Prospect List */}
          <div className="prospect-list" style={{ display: 'flex', flexDirection: 'column', gap: '6px', overflowY: 'auto', paddingRight: '4px' }}>
            <div className="prospect-list__header">
              <span className="prospect-list__label">Active Prospects</span>
              <button className="prospect-list__filter">Filter ▾</button>
            </div>
            {prospects.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-muted)', fontSize: '12px' }}>
                No prospects yet. Add some via the API.
              </div>
            ) : prospects.map((p, i) => (
              <div key={p.id}
                className={`prospect-item ${activeProspect?.id === p.id ? 'prospect-item--selected' : ''}`}
                onClick={() => selectProspect(p)}
                style={p.override_mode ? { borderColor: 'var(--accent-gold)', boxShadow: '0 0 8px rgba(240,180,41,.15)' } : {}}>
                <div className="prospect-item__avatar" style={{ background: getStageColor(p.stage) }}>
                  <span className="prospect-item__initial">{p.name?.charAt(0)?.toUpperCase() || '?'}</span>
                </div>
                <div className="prospect-item__body">
                  <div className="prospect-item__header">
                    <span className="prospect-item__name">{p.name || 'Unknown'}</span>
                    <span className="prospect-item__company">{p.company || ''}</span>
                    <span className="prospect-item__time">
                      {p.last_contacted ? (() => {
                        const diff = Date.now() - new Date(p.last_contacted).getTime();
                        const mins = Math.floor(diff / 60000);
                        if (mins < 1) return 'now';
                        if (mins < 60) return `${mins}m`;
                        return `${Math.floor(mins / 60)}h`;
                      })() : '—'}
                    </span>
                  </div>
                  <div className="prospect-item__preview">
                    {p.company ? `${p.company} · Score: ${p.lead_score}` : `Score: ${p.lead_score}`}
                  </div>
                  <div className="prospect-item__meta">
                    <span className="status-badge" style={{
                      background: `${getStageColor(p.stage)}15`,
                      color: getStageColor(p.stage),
                      borderColor: `${getStageColor(p.stage)}30`,
                    }}>{p.stage}</span>
                    {p.override_mode ? (
                      <span className="status-badge status-badge--override" style={{ animation: 'overrideGlow 400ms ease-in-out infinite alternate' }}>Override</span>
                    ) : null}
                    <span style={{ fontSize: '10px', color: 'var(--accent-cyan)', fontFamily: 'var(--mono)' }}>{p.response_count || 0} msgs</span>
                    <span style={{ fontSize: '10px', color: getLeadScoreColor(p.lead_score), fontFamily: 'var(--mono)' }}>{p.lead_score}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CENTER - Conversation View */}
          <div className="conversation-view" style={{ display: 'flex', flexDirection: 'column', background: 'var(--bg-base)', borderRadius: '8px', border: 'var(--border-thin)', overflow: 'hidden' }}>
            <div className="conversation-view__header">
              <div className="conversation-view__info">
                <div className="prospect-item__avatar" style={{ width: '28px', height: '28px', background: activeProspect ? getStageColor(activeProspect.stage) : 'var(--text-muted)' }}>
                  <span className="prospect-item__initial" style={{ fontSize: '10px' }}>{activeProspect?.name?.charAt(0)?.toUpperCase() || '?'}</span>
                </div>
                <div>
                  <div className="conversation-view__name">{activeProspect?.name || 'Select a prospect'}</div>
                  <div className="conversation-view__company">
                    {activeProspect
                      ? `${activeProspect.company || 'No company'} · ${activeProspect.stage} · Score: ${activeProspect.lead_score}`
                      : 'Click a prospect to view conversation'}
                  </div>
                </div>
                {activeProspect && (
                  <span className="status-badge" style={{
                    background: activeProspect.override_mode ? 'rgba(240,180,41,.12)' : 'rgba(15,158,117,.1)',
                    color: activeProspect.override_mode ? 'var(--accent-gold)' : 'var(--accent-teal)',
                    borderColor: activeProspect.override_mode ? 'rgba(240,180,41,.25)' : 'rgba(15,158,117,.2)',
                    animation: activeProspect.override_mode ? 'overrideGlow 400ms ease-in-out infinite alternate' : 'none',
                  }}>
                    {activeProspect.override_mode ? '✧ Override Active' : 'AI Handling'}
                  </span>
                )}
              </div>
              <div className="conversation-view__actions">
                <button className="section-header__btn" style={{ padding: '4px 10px', fontSize: '11px' }}
                  onClick={toggleOverride}
                  disabled={!activeProspect}>
                  ✦ {overrideMode ? 'Resume AI' : 'Override'}
                </button>
                <button className="section-header__btn" style={{ padding: '4px 10px', fontSize: '11px' }}
                  onClick={() => { fetchData(); if (activeProspect) loadResponses(activeProspect.id); }}>
                  ↻
                </button>
              </div>
            </div>

            <div className="conversation-view__body" style={{ flex: '1', overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {!activeProspect ? (
                <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)', fontSize: '13px' }}>
                  Select a prospect to view their conversation
                </div>
              ) : responses.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)', fontSize: '12px' }}>
                  No messages yet in this conversation
                </div>
              ) : responses.map((r, i) => {
                const isInbound = r.direction === 'inbound';
                const isAI = r.sent_by_ai === 1;
                const isHuman = r.sent_by_ai === 0;
                return (
                  <div key={r.id} className={`msg-bubble ${isInbound ? 'msg-bubble--prospect' : isHuman ? 'msg-bubble--jibon' : 'msg-bubble--agent'}`}
                    style={{ animationDelay: `${0.1 + i * 0.05}s` }}>
                    <div className="msg-bubble__avatar" style={{
                      background: isInbound ? 'var(--accent-blue)' : isHuman ? 'var(--accent-gold)' : 'var(--accent-cyan)',
                      color: 'var(--bg-base)'
                    }}>
                      {isInbound ? (activeProspect?.name?.charAt(0) || 'P') : isHuman ? 'J' : 'S'}
                    </div>
                    <div className={`msg-bubble__content ${isHuman ? 'msg-bubble__content--override' : ''}`}>
                      <div className="msg-bubble__header">
                        <span className="msg-bubble__sender" style={{
                          color: isInbound ? 'var(--text-primary)' : isHuman ? 'var(--accent-gold)' : 'var(--accent-cyan)'
                        }}>
                          {isInbound ? `${activeProspect?.name || 'Prospect'} ⬈` : isHuman ? 'Jibon ✦' : 'Sara 🤖'}
                        </span>
                        <span className="msg-bubble__time">
                          {new Date(r.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                        {isAI && <span className="msg-bubble__action">AI</span>}
                        {isHuman && <span className="msg-bubble__override-badge">Override ✦</span>}
                      </div>
                      <div className="msg-bubble__text" style={isHuman ? { color: 'var(--text-primary)' } : {}}>
                        {r.message}
                      </div>
                    </div>
                  </div>
                );
              })}
              {overrideMode && (
                <div className="msg-bubble msg-bubble--jibon" style={{ animation: 'msg-slide-in 180ms cubic-bezier(0.16,1,0.3,1)' }}>
                  <div className="msg-bubble__content msg-bubble__content--override">
                    <div className="msg-bubble__header">
                      <span className="msg-bubble__sender msg-bubble__sender--jibon">Jibon (You) ⭐</span>
                      <span className="msg-bubble__time">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      <span className="msg-bubble__override-badge">Override ✦</span>
                    </div>
                    <div className="msg-bubble__text msg-bubble__text--jibon">{cmdText || 'Type a message above...'}</div>
                  </div>
                </div>
              )}
            </div>

            <div className="conversation-view__input" style={{ padding: '12px 16px', borderTop: 'var(--border-thin)', background: 'var(--bg-surface)' }}>
              {overrideMode && (
                <div className="override-indicator" style={{ display: 'flex', marginBottom: '10px' }}>
                  <div className="override-indicator__icon">✦</div>
                  <div>
                    <div className="override-indicator__label">Override Mode — Speaking as Jibon</div>
                    <div className="override-indicator__desc">Your message will be sent directly, bypassing Sara</div>
                  </div>
                  <button className="override-indicator__exit" onClick={toggleOverride}>Resume AI</button>
                </div>
              )}
              <div className={`command-bar ${overrideMode ? 'command-bar--override' : ''}`}>
                <span className="command-bar__prefix">{overrideMode ? '✦' : '❯'}</span>
                <input className="command-bar__input" type="text"
                  placeholder={overrideMode ? 'Type your reply as Jibon...' : activeProspect ? 'Send a message to this prospect...' : 'Select a prospect first...'}
                  value={cmdText}
                  onChange={e => setCmdText(e.target.value)}
                  onKeyDown={handleKeyDown}
                  disabled={!activeProspect} />
                <button className="command-bar__btn command-bar__btn--send" title="Send" onClick={handleSend} disabled={sending || !activeProspect || !cmdText.trim()}>
                  {sending ? '⋯' : '⏎'}
                </button>
              </div>
              <div className="command-hints">
                <span className="command-hint"><span className="command-hint__key">✦</span> {overrideMode ? 'Sending as Jibon' : 'Sending as Sara'}</span>
                <span className="command-hint"><span className="command-hint__key">Enter</span> Send</span>
                {activeProspect && (
                  <span className="command-hint" style={{ color: getLeadScoreColor(activeProspect.lead_score), cursor: 'pointer' }} onClick={toggleOverride}>
                    <span className="command-hint__key">/override</span> {overrideMode ? 'Resume AI' : 'Speak as Jibon'}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* RIGHT - Prospect Intelligence Card */}
      <aside className="slide-panel" style={{ gridArea: 'slidepanel', overflowY: 'auto', borderLeft: 'var(--border-thin)', background: 'var(--bg-surface)', padding: '20px', zIndex: 50, display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {activeProspect ? (
          <>
            <div className="slide-panel__section">
              <div className="slide-panel__label">Prospect Intelligence</div>
              <div className="metric-hero--panel" style={{ padding: '16px', borderRadius: '8px', border: 'var(--border-thin)', background: 'var(--bg-base)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                  <div className="prospect-item__avatar" style={{ width: '40px', height: '40px', background: getStageColor(activeProspect.stage) }}>
                    <span style={{ fontWeight: '500', fontSize: '16px', color: 'var(--bg-base)' }}>{activeProspect.name?.charAt(0)?.toUpperCase() || '?'}</span>
                  </div>
                  <div>
                    <div style={{ fontWeight: '500', fontSize: '15px', color: 'var(--text-primary)' }}>{activeProspect.name}</div>
                    {activeProspect.company && <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{activeProspect.company}</div>}
                  </div>
                </div>
                <div className="slide-panel__divider" style={{ height: '0.5px', background: 'var(--border-default)', margin: '12px 0' }}></div>
                <div className="slide-panel__metric">
                  <span className="slide-panel__metric-label">Channel</span>
                  <span className="slide-panel__metric-value">{activeProspect.channel || 'whatsapp'}</span>
                </div>
                <div className="slide-panel__metric">
                  <span className="slide-panel__metric-label">Phone</span>
                  <span className="slide-panel__metric-value">{activeProspect.phone || '—'}</span>
                </div>
                <div className="slide-panel__metric">
                  <span className="slide-panel__metric-label">Stage</span>
                  <span className="slide-panel__metric-value" style={{ color: getStageColor(activeProspect.stage) }}>{activeProspect.stage}</span>
                </div>
                <div className="slide-panel__metric">
                  <span className="slide-panel__metric-label">Lead Score</span>
                  <span className="slide-panel__metric-value" style={{ color: getLeadScoreColor(activeProspect.lead_score) }}>
                    {activeProspect.lead_score}/100
                  </span>
                </div>
              </div>
            </div>

            <div className="slide-panel__section">
              <div className="slide-panel__label">Summary & Recommended Action</div>
              <div className="metric-hero--panel" style={{ padding: '14px', borderRadius: '8px', border: 'var(--border-thin)', background: 'var(--bg-base)' }}>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '8px', lineHeight: '1.6' }}>
                  {activeProspect.company
                    ? `Prospect from ${activeProspect.company} at ${activeProspect.stage} stage. Lead score ${activeProspect.lead_score}/100. ${responses.length} messages exchanged.`
                    : `Prospect at ${activeProspect.stage} stage. Lead score ${activeProspect.lead_score}/100. ${responses.length} messages exchanged.`
                  }
                </div>
                <div style={{ fontSize: '11px', color: 'var(--accent-teal)', padding: '8px 10px', borderRadius: '4px', background: 'rgba(15,158,117,.08)', border: '0.5px solid rgba(15,158,117,.15)' }}>
                  <strong>Recommended:</strong> {activeProspect.lead_score >= 70 ? 'High priority — move to proposal stage' : activeProspect.lead_score >= 40 ? 'Nurture with follow-up content' : 'Qualify further before investing time'}
                </div>
              </div>
            </div>

            <div className="slide-panel__section">
              <div className="slide-panel__label">Quick Actions</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <button className="section-header__btn" style={{ width: '100%', textAlign: 'center', padding: '8px' }} onClick={toggleOverride}>
                  ✦ {overrideMode ? 'Resume AI' : 'Enter Override Mode'}
                </button>
                <button className="section-header__btn" style={{ width: '100%', textAlign: 'center', padding: '8px' }}
                  onClick={() => { fetchData(); loadResponses(activeProspect.id); }}>
                  ↻ Refresh Conversation
                </button>
              </div>
            </div>
          </>
        ) : (
          <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-muted)', fontSize: '12px' }}>
            Select a prospect to view intelligence details
          </div>
        )}

        {pipeline && (
          <>
            <div className="slide-panel__divider" style={{ height: '0.5px', background: 'var(--border-default)', margin: '16px 0' }}></div>
            <div className="slide-panel__section">
              <div className="slide-panel__label">Pipeline Overview</div>
              <div className="metric-hero--panel" style={{ padding: '14px', borderRadius: '8px', border: 'var(--border-thin)', background: 'var(--bg-base)' }}>
                {pipeline.pipeline?.filter(s => s.count > 0).map((s, i) => (
                  <div key={i} className="slide-panel__metric">
                    <span className="slide-panel__metric-label" style={{ textTransform: 'capitalize' }}>{s.stage}</span>
                    <span className="slide-panel__metric-value" style={{ color: getStageColor(s.stage) }}>{s.count}</span>
                  </div>
                ))}
                {(!pipeline.pipeline || pipeline.pipeline.every(s => s.count === 0)) && (
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>No prospects in pipeline</div>
                )}
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
