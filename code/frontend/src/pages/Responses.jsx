import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { ResponsesSkeleton } from '../components/LoadingSkeleton';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: { 'Content-Type': 'application/json', 'x-api-key': 'nodi-dev-key-2026' },
});

export default function Responses() {
  const [responses, setResponses] = useState([]);
  const [selectedResponse, setSelectedResponse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  const fetchResponses = useCallback(async () => {
    try {
      const res = await API.get('/responses?handled=0');
      setResponses(res.data.data || []);
      setError(null);
    } catch (err) {
      console.error('Failed to fetch responses:', err);
      setError('Failed to load responses');
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchUnreadCount = useCallback(async () => {
    try {
      const res = await API.get('/responses/unread/count');
      setUnreadCount(res.data.data?.count || 0);
    } catch (err) {
      console.error('Failed to fetch unread count:', err);
    }
  }, []);

  useEffect(() => {
    fetchResponses();
    fetchUnreadCount();
    const interval = setInterval(() => {
      fetchResponses();
      fetchUnreadCount();
    }, 10000);
    return () => clearInterval(interval);
  }, [fetchResponses, fetchUnreadCount]);

  const handleAction = async (responseId, action) => {
    setActionLoading(true);
    try {
      switch (action) {
        case 'handle':
          await API.post(`/responses/${responseId}/handle`);
          break;
        case 'escalate':
          await API.post(`/responses/${responseId}/escalate`);
          break;
        case 'seen':
          await API.patch(`/responses/${responseId}/seen`);
          break;
      }
      // Refresh
      await fetchResponses();
      await fetchUnreadCount();
      if (action === 'handle' || action === 'escalate') {
        setSelectedResponse(null);
      }
    } catch (err) {
      console.error(`Failed to ${action} response:`, err);
    } finally {
      setActionLoading(false);
    }
  };

  const openResponse = async (response) => {
    setSelectedResponse(response);
    if (!response.handled) {
      await handleAction(response.id, 'seen');
    }
  };

  const timeSince = (dateStr) => {
    const diff = Date.now() - new Date(dateStr).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'just now';
    if (mins < 60) return `${mins}m ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  if (loading) {
    return <ResponsesSkeleton />;
  }

  return (
    <div className="shell-grid shell-grid--comms" style={{ height: '100%' }}>
      <div style={{ position: 'absolute', top: '8px', left: '50%', transform: 'translateX(-50%)', background: 'rgba(239,68,68,.12)', color: 'var(--accent-red)', padding: '3px 12px', borderRadius: '12px', fontSize: '10px', zIndex: 100, border: '0.5px solid rgba(239,68,68,.2)' }}>
        {unreadCount > 0 ? `🔴 ${unreadCount} unhandled response(s) need attention` : '✅ All responses handled'}
      </div>
      {error && (
        <div style={{ position: 'absolute', top: '38px', left: '50%', transform: 'translateX(-50%)', background: 'var(--accent-red)', color: '#fff', padding: '6px 16px', borderRadius: '6px', fontSize: '12px', zIndex: 100 }}>
          {error}
        </div>
      )}

      {/* LEFT - Response List */}
      <div className="conv-list" style={{ gridArea: 'left', overflowY: 'auto', borderRight: 'var(--border-thin)', background: 'var(--bg-base)', padding: '12px 0' }}>
        <div className="conv-list__header">
          <div>
            <div className="section-label">Inbox</div>
            <h1 className="section-header__title" style={{ fontSize: '18px', marginTop: '4px' }}>Responses</h1>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {unreadCount > 0 && (
              <span className="unread-badge unread-badge--red">{unreadCount}</span>
            )}
            <span className="conv-list__count">{responses.length}</span>
          </div>
        </div>
        <div className="conv-search" style={{ padding: '0 12px 10px' }}>
          <input className="conv-search__input" type="text" placeholder="Search responses..." />
        </div>
        {responses.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px 16px', color: 'var(--text-muted)', fontSize: '12px' }}>
            No unhandled responses
          </div>
        ) : responses.map((r, i) => (
          <div key={r.id}
            className={`conv-item ${selectedResponse?.id === r.id ? 'conv-item--selected' : ''}`}
            onClick={() => openResponse(r)}
            style={{
              animationDelay: `${0.1 + i * 0.03}s`,
              background: !r.handled ? 'rgba(239,68,68,.04)' : 'transparent',
              borderLeft: !r.handled ? '2px solid var(--accent-red)' : '2px solid transparent',
            }}>
            <div className="conv-item__avatar" style={{ background: r.sent_by_ai ? 'rgba(0,212,255,.15)' : 'rgba(59,130,246,.15)', color: r.sent_by_ai ? 'var(--accent-cyan)' : 'var(--accent-blue)' }}>
              {r.direction === 'inbound' ? '⬈' : '⬊'}
            </div>
            <div className="conv-item__body">
              <div className="conv-item__header">
                <span className="conv-item__name">{r.prospect_name || 'Unknown Prospect'}</span>
                <span className="conv-item__agent">{r.prospect_company || ''}</span>
                <span className="conv-item__time">{timeSince(r.created_at)}</span>
              </div>
              <div className="conv-item__preview">
                {r.message?.slice(0, 60) || '...'}{r.message?.length > 60 ? '...' : ''}
              </div>
              <div className="conv-item__meta">
                <span className="status-pill" style={{
                  background: r.sent_by_ai ? 'rgba(0,212,255,.1)' : 'rgba(59,130,246,.1)',
                  color: r.sent_by_ai ? 'var(--accent-cyan)' : 'var(--accent-blue)',
                  borderColor: r.sent_by_ai ? 'rgba(0,212,255,.2)' : 'rgba(59,130,246,.2)',
                }}>
                  {r.sent_by_ai ? 'AI' : 'Human'}
                </span>
                <span className="status-pill" style={{
                  background: r.handled ? 'rgba(15,158,117,.1)' : 'rgba(239,68,68,.1)',
                  color: r.handled ? 'var(--accent-teal)' : 'var(--accent-red)',
                  borderColor: r.handled ? 'rgba(15,158,117,.2)' : 'rgba(239,68,68,.2)',
                }}>
                  {r.handled ? 'Handled' : 'New'}
                </span>
                <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>{r.channel}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* CENTER - Response Detail */}
      <div className="msg-thread" style={{ gridArea: 'center', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div className="msg-thread__header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 20px', borderBottom: 'var(--border-thin)', background: 'var(--bg-surface)' }}>
          <div className="msg-thread__info">
            {selectedResponse ? (
              <>
                <div className="prospect-item__avatar" style={{ width: '28px', height: '28px', background: selectedResponse.sent_by_ai ? 'var(--accent-cyan)' : 'var(--accent-blue)' }}>
                  <span style={{ fontSize: '10px', color: 'var(--bg-base)', fontWeight: '500' }}>{selectedResponse.prospect_name?.charAt(0) || '?'}</span>
                </div>
                <div>
                  <div className="msg-thread__name">{selectedResponse.prospect_name || 'Unknown'}</div>
                  <div className="msg-thread__company">
                    {selectedResponse.prospect_company || 'No company'} · {selectedResponse.channel}
                    {selectedResponse.escalated ? ' · Escalated' : ''}
                  </div>
                </div>
                <span className="status-pill" style={{
                  background: selectedResponse.handled ? 'rgba(15,158,117,.1)' : 'rgba(239,68,68,.1)',
                  color: selectedResponse.handled ? 'var(--accent-teal)' : 'var(--accent-red)',
                  borderColor: selectedResponse.handled ? 'rgba(15,158,117,.2)' : 'rgba(239,68,68,.2)',
                }}>
                  {selectedResponse.handled ? 'Handled' : 'Unhandled'}
                </span>
              </>
            ) : (
              <div style={{ color: 'var(--text-muted)', fontSize: '13px' }}>Select a response to view details</div>
            )}
          </div>
        </div>

        <div className="msg-thread__body" style={{ flex: '1', overflowY: 'auto', padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {!selectedResponse ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)', fontSize: '13px' }}>
              Select a response from the inbox to view and handle it
            </div>
          ) : (
            <>
              <div className="msg-bubble msg-bubble--prospect" style={{ maxWidth: '90%', animation: 'msg-slide-in 180ms cubic-bezier(0.16,1,0.3,1)' }}>
                <div className="msg-bubble__avatar" style={{ background: 'var(--accent-blue)', color: 'var(--bg-base)' }}>
                  {selectedResponse.prospect_name?.charAt(0) || 'P'}
                </div>
                <div className="msg-bubble__content">
                  <div className="msg-bubble__header">
                    <span className="msg-bubble__sender">{selectedResponse.prospect_name || 'Prospect'} ⬈</span>
                    <span className="msg-bubble__time">
                      {new Date(selectedResponse.created_at).toLocaleString([], {
                        month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                      })}
                    </span>
                  </div>
                  <div className="msg-bubble__text" style={{ fontSize: '14px', lineHeight: '1.7' }}>
                    {selectedResponse.message}
                  </div>
                  <div className="msg-bubble__footer" style={{ marginTop: '8px', paddingTop: '8px', borderTop: '0.5px solid var(--border-default)' }}>
                    <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>
                      Via {selectedResponse.channel}
                      {selectedResponse.sent_by_ai ? ' · Sent by AI' : ' · Direct message'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="panel-divider"></div>

              {(selectedResponse.escalated) ? (
                <div style={{ padding: '12px', borderRadius: '6px', background: 'rgba(240,180,41,.06)', border: '0.5px solid rgba(240,180,41,.2)', textAlign: 'center' }}>
                  <div style={{ fontSize: '12px', color: 'var(--accent-gold)', fontWeight: '500' }}>✦ Escalated to Jibon</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>This response has been escalated for human review</div>
                </div>
              ) : selectedResponse.handled ? (
                <div style={{ padding: '12px', borderRadius: '6px', background: 'rgba(15,158,117,.06)', border: '0.5px solid rgba(15,158,117,.2)', textAlign: 'center' }}>
                  <div style={{ fontSize: '12px', color: 'var(--accent-teal)', fontWeight: '500' }}>✓ This response has been handled</div>
                </div>
              ) : (
                <div className="preview-actions" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <button className="preview-actions__btn preview-actions__btn--primary"
                    onClick={() => handleAction(selectedResponse.id, 'handle')}
                    disabled={actionLoading}
                    style={{ flex: '1', padding: '10px 16px', fontSize: '13px' }}>
                    🤖 Let Sara Handle
                  </button>
                  <button className="preview-actions__btn"
                    onClick={() => {
                      handleAction(selectedResponse.id, 'escalate');
                    }}
                    disabled={actionLoading}
                    style={{ flex: '1', padding: '10px 16px', fontSize: '13px', borderColor: 'var(--accent-gold)', color: 'var(--accent-gold)' }}>
                    ✦ I Will Reply
                  </button>
                  <button className="preview-actions__btn"
                    onClick={() => handleAction(selectedResponse.id, 'escalate')}
                    disabled={actionLoading}
                    style={{ flex: '1', padding: '10px 16px', fontSize: '13px', borderColor: 'var(--accent-red)', color: 'var(--accent-red)' }}>
                    ⬆ Escalate
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* RIGHT - Stats Panel */}
      <aside className="context-panel" style={{ gridArea: 'right', overflowY: 'auto', borderLeft: 'var(--border-thin)', background: 'var(--bg-surface)', padding: '20px' }}>
        <div className="panel-label">Response Stats</div>
        <div className="context-card">
          <div className="context-card__label">Unhandled</div>
          <div className="context-card__value" style={{ color: 'var(--accent-red)' }}>{unreadCount}</div>
        </div>
        <div className="context-card">
          <div className="context-card__label">Total Inbox</div>
          <div className="context-card__value">{responses.length}</div>
        </div>
        <div className="context-card">
          <div className="context-card__label">Last Updated</div>
          <div className="context-card__value" style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
            {new Date().toLocaleTimeString()}
          </div>
          <div style={{ fontSize: '10px', color: 'var(--accent-cyan)', marginTop: '4px' }}>Auto-refreshes every 10s</div>
        </div>

        <div className="panel-divider" style={{ margin: '16px 0' }}></div>
        <div className="panel-label">Quick Actions</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <button className="section-header__btn" style={{ width: '100%', padding: '8px' }}
            onClick={fetchResponses}>
            ↻ Refresh
          </button>
          {unreadCount > 0 && (
            <button className="section-header__btn" style={{ width: '100%', padding: '8px', color: 'var(--accent-cyan)', borderColor: 'var(--accent-cyan)' }}>
              Mark All Read
            </button>
          )}
        </div>
      </aside>
    </div>
  );
}
