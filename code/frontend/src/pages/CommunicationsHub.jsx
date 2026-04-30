import React, { useState, useEffect, useCallback } from 'react';
import { getAllMessages, getMessageThread, createTask, sendMessage } from '../api';
import { CommunicationsHubSkeleton } from '../components/LoadingSkeleton';

export default function CommunicationsHub() {
  const [allMessages, setAllMessages] = useState([]);
  const [activeConvId, setActiveConvId] = useState(null);
  const [threadMessages, setThreadMessages] = useState([]);
  const [override, setOverride] = useState(false);
  const [cmdText, setCmdText] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [sending, setSending] = useState(false);

  const fetchData = useCallback(async () => {
    try {
      const res = await getAllMessages();
      setAllMessages(res.data.data || []);
      setLastUpdated(new Date().toLocaleTimeString());
      setError(null);
    } catch (err) {
      console.error('CommsHub fetch error:', err);
      setError('Failed to load messages');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 10000);
    return () => clearInterval(interval);
  }, [fetchData]);

  // Group messages into conversations by participant pair
  const conversations = {};
  allMessages.forEach(m => {
    const key = [m.from_agent, m.to_agent].sort().join('::');
    if (!conversations[key]) {
      conversations[key] = {
        id: key,
        participants: [m.from_agent, m.to_agent],
        messages: [],
        lastTime: m.created_at,
      };
    }
    conversations[key].messages.push(m);
    if (m.created_at > conversations[key].lastTime) {
      conversations[key].lastTime = m.created_at;
    }
  });

  const convList = Object.values(conversations).sort((a, b) => new Date(b.lastTime) - new Date(a.lastTime));

  const loadThread = async (convId) => {
    setActiveConvId(convId);
    const conv = convList.find(c => c.id === convId);
    if (!conv) return;
    const [from, to] = conv.participants;
    try {
      const res = await getMessageThread(from, to);
      setThreadMessages(res.data.data || []);
    } catch {
      setThreadMessages(conv.messages);
    }
  };

  const handleSendCommand = async () => {
    if (!cmdText.trim() || !activeConvId) return;
    const conv = convList.find(c => c.id === activeConvId);
    if (!conv) return;

    setSending(true);
    try {
      await sendMessage({
        from_agent: 'Jibon',
        to_agent: conv.participants[0],
        message: cmdText.trim()
      });
      setCmdText('');
      fetchData();
    } catch (err) {
      console.error('Failed to send command:', err);
    } finally {
      setSending(false);
    }
  };

  const toggleOverride = () => setOverride(!override);

  if (loading) {
    return <CommunicationsHubSkeleton />;
  }

  const activeConv = convList.find(c => c.id === activeConvId);
  const displayMsgs = threadMessages.length > 0 ? threadMessages : (activeConv?.messages || []);

  return (
    <div className="shell-grid shell-grid--comms" >
      {error && (
        <div className="error-toast">
          {error}
        </div>
      )}
      <aside className="conv-list">
        <div className="conv-list__header">
          <span className="conv-list__label">Conversations</span>
          <span className="conv-list__count">{convList.length} active</span>
        </div>
        <div className="conv-search">
          <input className="conv-search__input" type="text" placeholder="Search conversations..." />
        </div>
        {convList.length === 0 ? (
          <div className="empty-state" style={{ padding: '40px 16px' }}>
            <div style={{ fontSize: '24px' }}>💬</div>
            <div className="empty-state__title">No conversations yet</div>
            <div className="empty-state__sub">Messages will appear once agents begin communicating</div>
            <button className="empty-state__action" onClick={fetchData}>↻ Refresh</button>
          </div>
        ) : convList.slice(0, 20).map((c, i) => (
          <div key={c.id}
            className={`conv-item ${activeConvId === c.id ? 'conv-item--selected' : ''}`}
            onClick={() => loadThread(c.id)}
            style={{ animationDelay: `${0.05 + i * 0.05}s` }}>
            <div className="conv-item__avatar" style={{ background: 'var(--accent-teal)', color: 'var(--bg-base)' }}>
              {c.participants[0][0]}{c.participants[1][0]}
            </div>
            <div className="conv-item__body">
              <div className="conv-item__header">
                <span className="conv-item__name">{c.participants.join(' ↔ ')}</span>
                <span className="conv-item__time">
                  {(() => {
                    const diff = Date.now() - new Date(c.lastTime).getTime();
                    const mins = Math.floor(diff / 60000);
                    if (mins < 1) return 'now';
                    if (mins < 60) return `${mins}m`;
                    return `${Math.floor(mins / 60)}h`;
                  })()}
                </span>
              </div>
              <div className="conv-item__preview">
                {c.messages[c.messages.length - 1]?.message?.slice(0, 60) || '...'}
              </div>
              <div className="conv-item__meta">
                <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>{c.messages.length} messages</span>
              </div>
            </div>
          </div>
        ))}
      </aside>

      <main className="msg-thread">
        <div className="msg-thread__header">
          <div className="msg-thread__info">
            <div className="conv-item__avatar" style={{ width: '28px', height: '28px', background: 'var(--accent-teal)', color: 'var(--bg-base)', fontSize: '10px' }}>
              {activeConv ? `${activeConv.participants[0][0]}${activeConv.participants[1][0]}` : '?'}
            </div>
            <div>
              <div className="msg-thread__name">
                {activeConv ? activeConv.participants.join(' ↔ ') : 'Select a conversation'}
              </div>
              <div className="msg-thread__company">
                {activeConv ? `${activeConv.messages.length} messages` : ''}
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {lastUpdated && <span className="update-timestamp">↻ {lastUpdated}</span>}
            <button className="section-header__btn" style={{ fontSize: '11px', padding: '4px 10px' }} onClick={toggleOverride}>✦ Override</button>
          </div>
        </div>

        <div className="msg-thread__body">
          <div className="msg-thread__body-inner">
            {!activeConv ? (
              <div className="empty-state" style={{ padding: '60px 20px', fontSize: '13px' }}>
                <div className="empty-state__title">Select a conversation</div>
                <div className="empty-state__sub">Choose a conversation from the left panel to view messages</div>
              </div>
            ) : displayMsgs.length === 0 ? (
              <div className="empty-state" style={{ padding: '60px 20px', fontSize: '13px' }}>
                <div className="empty-state__title">No messages in this thread</div>
                <div className="empty-state__sub">Messages will appear once the conversation progresses</div>
                <button className="empty-state__action" onClick={fetchData}>↻ Refresh</button>
              </div>
            ) : displayMsgs.map((m, i) => {
              const isAgent = m.from_agent !== 'Jibon';
              const avatarChar = m.from_agent?.[0] || '?';
              const colors = ['var(--accent-cyan)', 'var(--accent-teal)', 'var(--accent-purple)', 'var(--accent-blue)', 'var(--accent-amber)'];
              const bgColor = colors[i % colors.length];
              return (
                <div key={m.id || i} className={`msg-bubble ${isAgent ? 'msg-bubble--agent' : 'msg-bubble--prospect'}`}
                  style={{ animationDelay: `${0.1 + i * 0.1}s` }}>
                  <div className="msg-bubble__avatar" style={{ background: bgColor, color: 'var(--bg-base)' }}>{avatarChar}</div>
                  <div className="msg-bubble__content">
                    <div className="msg-bubble__header">
                      <span className="msg-bubble__sender" style={{ color: isAgent ? 'var(--accent-cyan)' : 'var(--text-primary)' }}>{m.from_agent}</span>
                      <span className="msg-bubble__time">{new Date(m.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                    <div className="msg-bubble__text">{m.message}</div>
                  </div>
                </div>
              );
            })}
            {override && (
              <div className="msg-bubble msg-bubble--jibon" style={{ display: 'flex' }}>
                <div className="msg-bubble__content msg-bubble__content--override">
                  <div className="msg-bubble__header">
                    <span className="msg-bubble__sender msg-bubble__sender--jibon">Jibon (You) ⭐</span>
                    <span className="msg-bubble__time">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    <span className="msg-bubble__override-badge">Override ✦</span>
                  </div>
                  <div className="msg-bubble__text msg-bubble__text--jibon">{cmdText || 'Type a command above...'}</div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="jibon-bar-wrap">
          <div className="override-indicator" style={{ display: override ? 'flex' : 'none', marginBottom: '10px' }}>
            <div className="override-indicator__icon">✦</div>
            <div>
              <div className="override-indicator__label">Override Mode Active</div>
              <div className="override-indicator__desc">Creating task as Jibon</div>
            </div>
            <button className="override-indicator__exit" onClick={toggleOverride}>Exit</button>
          </div>
          <div className={`jibon-bar ${override ? 'jibon-bar--override' : ''}`}>
            <span className="jibon-bar__label">★ Jibon</span>
            <span className="jibon-bar__prefix">❯</span>
            <input className="jibon-bar__input" type="text"
              placeholder={activeConvId ? 'Type a command or task...' : 'Select a conversation first'}
              value={cmdText} onChange={e => setCmdText(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') handleSendCommand(); }}
              disabled={!activeConvId} />
            <button className="jibon-bar__btn" onClick={handleSendCommand} disabled={sending || !activeConvId}>
              {sending ? '⋯' : '⏎'}
            </button>
          </div>
          <div className="cmd-hints">
            <span className="cmd-hint"><span className="cmd-hint__key">Enter</span> Send command</span>
            <span className="cmd-hint"><span className="cmd-hint__key">✦ Override</span> Create task</span>
          </div>
        </div>
      </main>

      <aside className="context-panel">
        <div className="panel-label">Communication Hub</div>
        <div className="context-card">
          <div className="context-card__label">Total Conversations</div>
          <div style={{ fontFamily: 'var(--mono)', fontWeight: '500', fontSize: '28px', color: 'var(--accent-cyan)', marginTop: '4px' }}>{convList.length}</div>
        </div>
        <div className="context-card">
          <div className="context-card__label">Total Messages</div>
          <div style={{ fontFamily: 'var(--mono)', fontWeight: '500', fontSize: '28px', color: 'var(--accent-teal)', marginTop: '4px' }}>{allMessages.length}</div>
        </div>
        <div className="context-card">
          <div className="context-card__label">Unread</div>
          <div style={{ fontFamily: 'var(--mono)', fontWeight: '500', fontSize: '28px', color: 'var(--accent-amber)', marginTop: '4px' }}>
            {allMessages.filter(m => !m.read).length}
          </div>
        </div>
        <div className="divider" style={{ height: '0.5px', background: 'var(--border-default)', margin: '12px 0' }}></div>
        <div className="panel-label">Quick Actions</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <button className="section-header__btn" style={{ width: '100%', textAlign: 'center', padding: '7px' }} onClick={toggleOverride}>✦ Enter Override</button>
          <button className="section-header__btn" style={{ width: '100%', textAlign: 'center', padding: '7px' }} onClick={fetchData}>↻ Refresh</button>
        </div>
      </aside>
    </div>
  );
}
