// LoadingSkeleton.jsx — Reusable skeleton screen components
// Resolves: "Add Loading States" blocker (task_4)
// Provides: skeleton cards, text lines, avatars, chart bars, metric cards

import React from 'react';

// Base skeleton block with shimmer animation
const baseStyles = {
  background: 'linear-gradient(90deg, var(--bg-surface) 25%, var(--bg-raised) 50%, var(--bg-surface) 75%)',
  backgroundSize: '200% 100%',
  animation: 'shimmer 1.5s ease-in-out infinite',
  borderRadius: '4px',
};

const shimmerKeyframes = `
@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
`;

// Inject keyframes once
if (typeof document !== 'undefined' && !document.getElementById('skeleton-shimmer')) {
  const style = document.createElement('style');
  style.id = 'skeleton-shimmer';
  style.textContent = shimmerKeyframes;
  document.head.appendChild(style);
}

// ─── Skeleton Components ───

export function SkeletonBlock({ width = '100%', height = '16px', style = {} }) {
  return <div style={{ ...baseStyles, width, height, ...style }} />;
}

export function SkeletonAvatar({ size = 32, style = {} }) {
  return <div style={{ ...baseStyles, width: size, height: size, borderRadius: '50%', flexShrink: 0, ...style }} />;
}

export function SkeletonCard({ lines = 3, avatar = false, style = {} }) {
  return (
    <div style={{
      padding: '14px', borderRadius: '8px', border: '0.5px solid var(--border-default)',
      background: 'var(--bg-surface)', display: 'flex', flexDirection: 'column', gap: '10px',
      ...style
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        {avatar && <SkeletonAvatar size={32} />}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <SkeletonBlock width="60%" height="14px" />
          <SkeletonBlock width="40%" height="10px" />
        </div>
      </div>
      {Array.from({ length: lines }).map((_, i) => (
        <SkeletonBlock key={i} width={`${70 + Math.random() * 30}%`} height="10px" />
      ))}
    </div>
  );
}

export function SkeletonMetricCard({ style = {} }) {
  return (
    <div style={{
      padding: '16px', borderRadius: '8px', border: '0.5px solid var(--border-default)',
      background: 'var(--bg-surface)', display: 'flex', flexDirection: 'column', gap: '8px',
      ...style
    }}>
      <SkeletonBlock width="50%" height="10px" />
      <SkeletonBlock width="30%" height="28px" />
      <SkeletonBlock width="40%" height="10px" />
    </div>
  );
}

export function SkeletonTableRow({ cols = 4, style = {} }) {
  return (
    <div style={{ display: 'flex', gap: '16px', padding: '10px 12px', borderBottom: '0.5px solid var(--border-default)', ...style }}>
      {Array.from({ length: cols }).map((_, i) => (
        <SkeletonBlock key={i} width={`${100 / cols}%`} height="12px" />
      ))}
    </div>
  );
}

export function SkeletonBarChart({ bars = 7, style = {} }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px', height: '120px', ...style }}>
      {Array.from({ length: bars }).map((_, i) => (
        <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
          <SkeletonBlock width="100%" height={`${30 + Math.random() * 60}px`} style={{ borderRadius: '4px 4px 0 0' }} />
          <SkeletonBlock width="100%" height="10px" />
        </div>
      ))}
    </div>
  );
}

export function SkeletonKanbanBoard({ columns = 4, cardsPerCol = 3 }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${columns}, 1fr)`, gap: '10px' }}>
      {Array.from({ length: columns }).map((_, ci) => (
        <div key={ci} style={{ display: 'flex', flexDirection: 'column', gap: '8px', padding: '12px', borderRadius: '8px', border: '0.5px solid var(--border-default)' }}>
          <SkeletonBlock width="60%" height="14px" />
          <SkeletonBlock width="30%" height="10px" style={{ marginBottom: '4px' }} />
          {Array.from({ length: cardsPerCol }).map((_, i) => (
            <SkeletonCard key={i} lines={2} />
          ))}
        </div>
      ))}
    </div>
  );
}

// ─── Page-specific skeleton screens ───

export function MissionControlSkeleton() {
  return (
    <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <SkeletonBlock width="200px" height="16px" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
        {Array.from({ length: 4 }).map((_, i) => <SkeletonMetricCard key={i} />)}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        <SkeletonCard lines={6} />
        <SkeletonCard lines={8} />
      </div>
      <SkeletonBlock width="100%" height="200px" />
    </div>
  );
}

export function AgentFloorSkeleton() {
  return (
    <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <SkeletonBlock width="200px" height="16px" />
      <div style={{ display: 'flex', gap: '8px' }}>
        {Array.from({ length: 5 }).map((_, i) => <SkeletonBlock key={i} width="80px" height="28px" style={{ borderRadius: '4px' }} />)}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '10px' }}>
        {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} lines={3} avatar />)}
      </div>
    </div>
  );
}

export function OperationsBoardSkeleton() {
  return (
    <div style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <SkeletonBlock width="200px" height="16px" />
      <SkeletonKanbanBoard columns={4} cardsPerCol={3} />
    </div>
  );
}

export function ProspectRoomSkeleton() {
  return (
    <div style={{ padding: '20px', display: 'flex', gap: '16px', height: '100%' }}>
      <div style={{ width: '280px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <SkeletonBlock width="150px" height="14px" />
        {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} lines={2} avatar />)}
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '10px', borderRadius: '8px', border: '0.5px solid var(--border-default)', padding: '16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <SkeletonAvatar size={36} />
          <div style={{ flex: 1 }}>
            <SkeletonBlock width="40%" height="14px" />
            <SkeletonBlock width="60%" height="10px" />
          </div>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px', justifyContent: 'center', padding: '20px' }}>
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} style={{ display: 'flex', gap: '8px', justifyContent: i % 2 === 0 ? 'flex-start' : 'flex-end' }}>
              {i % 2 === 0 && <SkeletonAvatar size={24} />}
              <SkeletonBlock width={`${50 + Math.random() * 40}%`} height="40px" style={{ borderRadius: '8px' }} />
              {i % 2 !== 0 && <SkeletonAvatar size={24} />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ResponsesSkeleton() {
  return (
    <div style={{ display: 'flex', height: '100%' }}>
      <div style={{ width: '280px', borderRight: '0.5px solid var(--border-default)', padding: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <SkeletonBlock width="120px" height="14px" />
        <SkeletonBlock width="100%" height="28px" style={{ borderRadius: '4px' }} />
        {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} lines={2} avatar />)}
      </div>
      <div style={{ flex: 1, padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'center', justifyContent: 'center' }}>
        <SkeletonAvatar size={48} />
        <SkeletonBlock width="200px" height="14px" />
        <SkeletonBlock width="300px" height="80px" style={{ borderRadius: '8px' }} />
      </div>
    </div>
  );
}

export function FinanceDeskSkeleton() {
  return (
    <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <SkeletonBlock width="200px" height="16px" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '10px' }}>
        {Array.from({ length: 4 }).map((_, i) => <SkeletonMetricCard key={i} />)}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        {Array.from({ length: 2 }).map((_, i) => <SkeletonCard key={i} lines={6} />)}
      </div>
      <SkeletonBlock width="100%" height="200px" />
    </div>
  );
}

export function IntelligenceCenterSkeleton() {
  return (
    <div style={{ padding: '20px', display: 'flex', gap: '16px', height: '100%' }}>
      <div style={{ width: '280px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <SkeletonBlock width="150px" height="14px" />
        <SkeletonBlock width="100%" height="28px" style={{ borderRadius: '4px' }} />
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 0' }}>
            {React.createElement(SkeletonBlock, { width: '16px', height: '16px', style: { borderRadius: '3px' } })}
            <SkeletonBlock width="70%" height="12px" />
            <SkeletonBlock width="40px" height="10px" />
          </div>
        ))}
      </div>
      <div style={{ flex: 1 }}>
        <SkeletonCard lines={10} />
      </div>
    </div>
  );
}

export function CommunicationsHubSkeleton() {
  return (
    <div style={{ display: 'flex', height: '100%' }}>
      <div style={{ width: '280px', borderRight: '0.5px solid var(--border-default)', padding: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <SkeletonBlock width="150px" height="14px" />
        {Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={i} lines={1} avatar />)}
      </div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '16px', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <SkeletonAvatar size={28} />
          <SkeletonBlock width="30%" height="14px" />
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px', justifyContent: 'center' }}>
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} style={{ display: 'flex', gap: '8px', justifyContent: i % 2 === 0 ? 'flex-start' : 'flex-end' }}>
              <SkeletonBlock width={`${40 + Math.random() * 40}%`} height="32px" style={{ borderRadius: '6px' }} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function MorningBriefingSkeleton() {
  return (
    <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <SkeletonBlock width="180px" height="16px" />
      <SkeletonCard lines={2} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
        <SkeletonMetricCard />
        <SkeletonMetricCard />
        <SkeletonMetricCard />
      </div>
      <SkeletonCard lines={6} />
    </div>
  );
}
