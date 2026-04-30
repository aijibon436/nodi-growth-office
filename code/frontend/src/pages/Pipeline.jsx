import React, { useState, useEffect, useCallback, useRef } from 'react';
import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  headers: { 'Content-Type': 'application/json', 'x-api-key': 'nodi-dev-key-2026' },
});

// Map frontend column names to backend stage values
const COLUMNS = [
  { id: 'new', label: 'Cold', icon: '❄️', color: '#00d4ff' },
  { id: 'contacted', label: 'Contacted', icon: '📞', color: '#3b82f6' },
  { id: 'qualified', label: 'Replied', icon: '💬', color: '#7c3aed' },
  { id: 'proposal', label: 'Demo Booked', icon: '📅', color: '#f59e0b' },
  { id: 'negotiation', label: 'Negotiating', icon: '🤝', color: '#f97316' },
  { id: 'closed', label: 'Paying', icon: '💰', color: '#0f9e75' },
  { id: 'lost', label: 'Lost', icon: '🚫', color: '#ef4444' },
];

// Display columns — one per API stage, with correct display names
// PATCH /api/prospects/:id always uses API stage values (new, contacted, etc.)
const DISPLAY_COLUMNS = [
  { stage: 'new', label: 'Cold', icon: '❄️', color: '#00d4ff' },
  { stage: 'contacted', label: 'Contacted', icon: '📞', color: '#3b82f6' },
  { stage: 'qualified', label: 'Replied', icon: '💬', color: '#7c3aed' },
  { stage: 'proposal', label: 'Demo Booked', icon: '📅', color: '#f59e0b' },
  { stage: 'negotiation', label: 'Negotiating', icon: '🤝', color: '#f97316' },
  { stage: 'closed', label: 'Paying', icon: '💰', color: '#0f9e75' },
  { stage: 'lost', label: 'Lost', icon: '🚫', color: '#ef4444' },
];

// Stage display name lookup
const stageLabel = (stage) => {
  const col = DISPLAY_COLUMNS.find(c => c.stage === stage);
  return col ? col.label : stage;
};

function getDaysInStage(prospect) {
  if (!prospect.updated_at && !prospect.created_at) return 0;
  const created = new Date(prospect.updated_at || prospect.created_at);
  const now = new Date();
  return Math.floor((now - created) / (1000 * 60 * 60 * 24));
}

function ProspectCard({ prospect, onSelect, isSelected, onDragStart }) {
  const days = getDaysInStage(prospect);
  const scoreColor = prospect.lead_score >= 70
    ? 'var(--accent-teal)'
    : prospect.lead_score >= 40
    ? 'var(--accent-amber)'
    : 'var(--accent-red)';

  return (
    <div
      className={`pipeline-card ${isSelected ? 'pipeline-card--selected' : ''}`}
      draggable
      onDragStart={(e) => {
        e.dataTransfer.setData('text/plain', JSON.stringify({ id: prospect.id, stage: prospect.stage }));
        onDragStart?.(prospect);
      }}
      onClick={() => onSelect(prospect)}
      style={{
        animationDelay: '0s',
        borderLeft: `2px solid ${scoreColor}`,
      }}
    >
      <div className="pipeline-card__header">
        <span className="pipeline-card__name">{prospect.name}</span>
        {prospect.override_mode ? (
          <span className="pipeline-card__badge" style={{ background: 'rgba(239,68,68,.15)', color: 'var(--accent-red)' }}>✋</span>
        ) : null}
      </div>
      <div className="pipeline-card__company">{prospect.company || '—'}</div>
      <div className="pipeline-card__meta">
        <span className="pipeline-card__channel">
          <span className="pipeline-card__icon">📱</span>
          {prospect.channel || 'whatsapp'}
        </span>
        <span className="pipeline-card__score" style={{ color: scoreColor }}>
          {prospect.lead_score}
        </span>
      </div>
      <div className="pipeline-card__footer">
        <span style={{ fontSize: '9px', color: 'var(--text-muted)' }}>
          {days}d in stage
        </span>
        {prospect.assigned_agent && (
          <span style={{
            fontSize: '9px',
            color: 'var(--accent-cyan)',
            fontFamily: 'var(--mono)',
            padding: '1px 5px',
            borderRadius: '3px',
            background: 'rgba(0,212,255,.08)',
          }}>
            {prospect.assigned_agent}
          </span>
        )}
      </div>
    </div>
  );
}

export default function Pipeline() {
  const [prospects, setProspects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedProspect, setSelectedProspect] = useState(null);
  const [dragOverCol, setDragOverCol] = useState(null);
  const [movingProspectId, setMovingProspectId] = useState(null);
  const dragTimeoutRef = useRef(null);

  const fetchProspects = useCallback(async () => {
    try {
      const res = await API.get('/prospects?t=' + Date.now());
      setProspects(res.data.data || []);
      setError(null);
    } catch (err) {
      console.error('Failed to fetch prospects:', err);
      setError('Failed to load pipeline');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProspects();
    const interval = setInterval(fetchProspects, 15000);
    return () => clearInterval(interval);
  }, [fetchProspects]);

  // Group prospects by stage for display
  const getProspectsForColumn = (col) => {
    return prospects.filter(p => p.stage === col.stage && p.status === 'active');
  };

  const handleDrop = async (e, targetCol) => {
    e.preventDefault();
    setDragOverCol(null);
    setMovingProspectId(null);
    if (dragTimeoutRef.current) clearTimeout(dragTimeoutRef.current);

    try {
      const data = JSON.parse(e.dataTransfer.getData('text/plain'));
      const { id, stage: fromStage } = data;

      // Target stage is always the API value (new, contacted, etc.)
      const targetStage = targetCol.stage;
      if (!targetStage) return;

      if (fromStage === targetStage) return;

      setMovingProspectId(id);
      await API.patch(`/prospects/${id}`, { stage: targetStage });

      // Refresh to get real data
      await fetchProspects();
    } catch (err) {
      console.error('Failed to move prospect:', err);
    } finally {
      setMovingProspectId(null);
    }
  };

  const handleDragOver = (e, col) => {
    e.preventDefault();
    setDragOverCol(col.id);
  };

  const handleDragLeave = () => {
    // Small delay to avoid flickering when crossing child elements
    if (dragTimeoutRef.current) clearTimeout(dragTimeoutRef.current);
    dragTimeoutRef.current = setTimeout(() => setDragOverCol(null), 100);
  };

  if (loading) {
    return (
      <div style={{ padding: '20px', display: 'flex', gap: '10px', height: '100%' }}>
        {DISPLAY_COLUMNS.map(col => (
          <div key={col.id} style={{
            flex: 1,
            borderRadius: '8px',
            border: '0.5px solid var(--border-default)',
            padding: '10px',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
          }}>
            <div style={{
              height: '14px',
              width: '60%',
              background: 'linear-gradient(90deg, var(--bg-surface) 25%, var(--bg-raised) 50%, var(--bg-surface) 75%)',
              backgroundSize: '200% 100%',
              animation: 'shimmer 1.5s ease-in-out infinite',
              borderRadius: '4px',
            }} />
            <div style={{
              height: '10px',
              width: '30%',
              background: 'linear-gradient(90deg, var(--bg-surface) 25%, var(--bg-raised) 50%, var(--bg-surface) 75%)',
              backgroundSize: '200% 100%',
              animation: 'shimmer 1.5s ease-in-out infinite',
              borderRadius: '4px',
            }} />
            {[1, 2, 3].map(i => (
              <div key={i} style={{
                height: '80px',
                borderRadius: '6px',
                background: 'linear-gradient(90deg, var(--bg-surface) 25%, var(--bg-raised) 50%, var(--bg-surface) 75%)',
                backgroundSize: '200% 100%',
                animation: 'shimmer 1.5s ease-in-out infinite',
                animationDelay: `${i * 0.1}s`,
              }} />
            ))}
          </div>
        ))}
      </div>
    );
  }

  const grouped = DISPLAY_COLUMNS.map(col => ({
    ...col,
    prospects: getProspectsForColumn(col),
    count: getProspectsForColumn(col).length,
  }));

  return (
    <div className="shell-grid shell-grid--pipeline" style={{ height: '100%' }}>
      {error && (
        <div style={{
          position: 'absolute', top: '8px', left: '50%', transform: 'translateX(-50%)',
          background: 'var(--accent-red)', color: '#fff', padding: '6px 16px',
          borderRadius: '6px', fontSize: '12px', zIndex: 100,
        }}>
          {error}
        </div>
      )}

      {/* Kanban Board */}
      <div className="pipeline-board" style={{
        gridArea: 'board',
        overflowX: 'auto',
        overflowY: 'hidden',
        padding: '16px 20px',
        display: 'flex',
        gap: '10px',
      }}>
        {grouped.map(col => (
          <div
            key={col.id}
            className={`pipeline-column ${dragOverCol === col.id ? 'pipeline-column--drag-over' : ''}`}
            onDragOver={(e) => handleDragOver(e, col)}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, col)}
            style={{
              minWidth: '240px',
              maxWidth: '300px',
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              background: 'var(--bg-surface)',
              borderRadius: '8px',
              border: `0.5px solid ${dragOverCol === col.id ? col.color : 'var(--border-default)'}`,
              transition: 'border-color 150ms, background 150ms',
            }}
          >
            {/* Column Header */}
            <div className="pipeline-column__header" style={{
              padding: '10px 12px',
              borderBottom: '0.5px solid var(--border-default)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ fontSize: '14px' }}>{col.icon}</span>
                <span style={{
                  fontWeight: '500',
                  fontSize: '12px',
                  color: 'var(--text-primary)',
                }}>
                  {col.label}
                </span>
              </div>
              <span className="pipeline-column__count" style={{
                background: `${col.color}18`,
                color: col.color,
                padding: '1px 7px',
                borderRadius: '4px',
                fontSize: '10px',
                fontWeight: '600',
                fontFamily: 'var(--mono)',
              }}>
                {col.count}
              </span>
            </div>

            {/* Column Body */}
            <div className="pipeline-column__body" style={{
              flex: 1,
              overflowY: 'auto',
              padding: '6px',
              display: 'flex',
              flexDirection: 'column',
              gap: '4px',
              minHeight: '100px',
            }}>
              {col.prospects.length === 0 ? (
                <div className="pipeline-column__empty" style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: '100%',
                  minHeight: '60px',
                  color: 'var(--text-muted)',
                  fontSize: '11px',
                  textAlign: 'center',
                  padding: '16px',
                }}>
                  {movingProspectId ? 'Moving...' : 'Drop prospects here'}
                </div>
              ) : (
                col.prospects.map(p => (
                  <ProspectCard
                    key={p.id}
                    prospect={p}
                    onSelect={setSelectedProspect}
                    isSelected={selectedProspect?.id === p.id}
                  />
                ))
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Right Detail Panel */}
      <aside className="pipeline-detail" style={{
        gridArea: 'detail',
        overflowY: 'auto',
        borderLeft: 'var(--border-thin)',
        background: 'var(--bg-surface)',
        padding: '20px',
      }}>
        {selectedProspect ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '8px',
                background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-blue))',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontWeight: '600',
                fontSize: '16px',
              }}>
                {selectedProspect.name?.charAt(0) || '?'}
              </div>
              <div>
                <div className="msg-thread__name" style={{ fontSize: '16px' }}>{selectedProspect.name}</div>
                <div className="msg-thread__company" style={{ fontSize: '12px' }}>
                  {selectedProspect.company || 'No company'}
                </div>
              </div>
            </div>

            <div style={{ padding: '12px', borderRadius: '6px', border: '0.5px solid var(--border-default)', background: 'var(--bg-base)' }}>
              <div className="panel-label" style={{ marginBottom: '8px' }}>Prospect Details</div>
              <div className="prospect-detail__row">
                <span className="prospect-detail__label">Channel</span>
                <span className="prospect-detail__value">{selectedProspect.channel || 'whatsapp'}</span>
              </div>
              <div className="prospect-detail__row">
                <span className="prospect-detail__label">Lead Score</span>
                <span className="prospect-detail__value" style={{
                  color: selectedProspect.lead_score >= 70 ? 'var(--accent-teal)' : selectedProspect.lead_score >= 40 ? 'var(--accent-amber)' : 'var(--accent-red)',
                }}>
                  {selectedProspect.lead_score}/100
                </span>
              </div>
              <div className="prospect-detail__row">
                <span className="prospect-detail__label">Stage</span>
                <span className="prospect-detail__value">
                  {stageLabel(selectedProspect.stage)}
                </span>
              </div>
              <div className="prospect-detail__row">
                <span className="prospect-detail__label">Days in Stage</span>
                <span className="prospect-detail__value">{getDaysInStage(selectedProspect)}d</span>
              </div>
              <div className="prospect-detail__row">
                <span className="prospect-detail__label">Status</span>
                <span className="prospect-detail__value">{selectedProspect.status || 'active'}</span>
              </div>
              {selectedProspect.assigned_agent && (
                <div className="prospect-detail__row">
                  <span className="prospect-detail__label">Assigned To</span>
                  <span className="prospect-detail__value" style={{ color: 'var(--accent-cyan)' }}>
                    {selectedProspect.assigned_agent}
                  </span>
                </div>
              )}
              <div className="prospect-detail__row">
                <span className="prospect-detail__label">Created</span>
                <span className="prospect-detail__value" style={{ fontSize: '11px' }}>
                  {selectedProspect.created_at ? new Date(selectedProspect.created_at).toLocaleDateString() : '—'}
                </span>
              </div>
              {selectedProspect.last_contacted && (
                <div className="prospect-detail__row">
                  <span className="prospect-detail__label">Last Contacted</span>
                  <span className="prospect-detail__value" style={{ fontSize: '11px' }}>
                    {new Date(selectedProspect.last_contacted).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              )}
            </div>

            <div style={{ padding: '12px', borderRadius: '6px', border: '0.5px solid var(--border-default)', background: 'var(--bg-base)' }}>
              <div className="panel-label" style={{ marginBottom: '8px' }}>Lead Score Indicator</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{
                  flex: 1,
                  height: '6px',
                  borderRadius: '3px',
                  background: 'var(--border-default)',
                  overflow: 'hidden',
                }}>
                  <div style={{
                    width: `${selectedProspect.lead_score}%`,
                    height: '100%',
                    borderRadius: '3px',
                    background: selectedProspect.lead_score >= 70
                      ? 'var(--accent-teal)'
                      : selectedProspect.lead_score >= 40
                      ? 'var(--accent-amber)'
                      : 'var(--accent-red)',
                    transition: 'width 300ms',
                  }} />
                </div>
                <span style={{
                  fontFamily: 'var(--mono)',
                  fontSize: '12px',
                  fontWeight: '600',
                  color: selectedProspect.lead_score >= 70
                    ? 'var(--accent-teal)'
                    : selectedProspect.lead_score >= 40
                    ? 'var(--accent-amber)'
                    : 'var(--accent-red)',
                }}>
                  {selectedProspect.lead_score}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '4px', fontSize: '9px', color: 'var(--text-muted)' }}>
                <span>Low (0-39)</span>
                <span>Medium (40-69)</span>
                <span>High (70-100)</span>
              </div>
            </div>

            {selectedProspect.override_mode ? (
              <div style={{
                padding: '10px',
                borderRadius: '6px',
                background: 'rgba(239,68,68,.06)',
                border: '0.5px solid rgba(239,68,68,.2)',
                textAlign: 'center',
                fontSize: '11px',
                color: 'var(--accent-red)',
              }}>
                ✋ Human override mode active — AI replies disabled
              </div>
            ) : null}
          </div>
        ) : (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%',
            color: 'var(--text-muted)',
            fontSize: '13px',
            textAlign: 'center',
            padding: '40px',
          }}>
            <div>
              <div style={{ fontSize: '32px', marginBottom: '12px', opacity: '0.3' }}>👤</div>
              <div>Click a prospect card to view details</div>
              <div style={{ fontSize: '11px', marginTop: '4px' }}>
                Drag cards between columns to update their stage
              </div>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
