import React, { useState, useEffect, useCallback, useRef } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import MissionControl from './pages/MissionControl';
import AgentFloor from './pages/AgentFloor';
import ProspectRoom from './pages/ProspectRoom';
import Responses from './pages/Responses';
import CommunicationsHub from './pages/CommunicationsHub';
import OperationsBoard from './pages/OperationsBoard';
import Pipeline from './pages/Pipeline';
import IntelligenceCenter from './pages/IntelligenceCenter';
import FinanceDesk from './pages/FinanceDesk';
import MorningBriefing from './pages/MorningBriefing';
import axios from 'axios';
import './App.css';

function AppShell() {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [timeStr, setTimeStr] = useState(() => {
    const d = new Date();
    return d.toISOString().slice(11,19) + ' UTC';
  });

  // Live clock — update every 1 second
  useEffect(() => {
    const id = setInterval(() => {
      setTimeStr(new Date().toISOString().slice(11,19) + ' UTC');
    }, 1000);
    return () => clearInterval(id);
  }, []);
  const [unreadResponseCount, setUnreadResponseCount] = useState(0);

  // Auto-collapse sidebar on mobile + track mobile state
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (mobile && !sidebarCollapsed) {
        setSidebarCollapsed(true);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [sidebarCollapsed]);

  // Update document title with unread count (FIX 5)
  useEffect(() => {
    if (unreadResponseCount > 0) {
      document.title = `(${unreadResponseCount}) Control Room`;
    } else {
      document.title = 'Control Room';
    }
  }, [unreadResponseCount]);
  const [prospectCount, setProspectCount] = useState(0);

  // Poll for unread response count
  const fetchUnreadCount = useCallback(async () => {
    try {
      const api = axios.create({
        baseURL: import.meta.env.VITE_API_URL || '/api',
        headers: { 'Content-Type': 'application/json', 'x-api-key': 'nodi-dev-key-2026' },
      });
      const res = await api.get('/responses/unread/count');
      setUnreadResponseCount(res.data.data?.count || 0);
      const prosRes = await api.get('/prospects');
      setProspectCount(prosRes.data.data?.length || 0);
    } catch (err) {
      // Silently fail
    }
  }, []);

  useEffect(() => {
    fetchUnreadCount();
    const interval = setInterval(fetchUnreadCount, 10000);
    return () => clearInterval(interval);
  }, [fetchUnreadCount]);

  // Determine page context
  const path = location.pathname;

  const isActive = (p) => location.pathname === p;

  // Collapsed sidebar width
  const sidebarClass = sidebarCollapsed ? 'sidebar sidebar--collapsed' : 'sidebar';

  return (
    <div className="app-shell">
      {/* TOP BAR */}
      <header className="top-bar">
        <div className="top-bar__left">
          <button className="sidebar-toggle" onClick={() => setSidebarCollapsed(!sidebarCollapsed)}>
            {sidebarCollapsed ? '☰' : '✕'}
          </button>
          <div className="top-bar__logo">
            <div className="top-bar__logo-dot"></div>
            NODI CONTROL
          </div>
          <nav className="top-bar__nav">
            <button className={`top-bar__nav-item ${isActive('/prospect-room') ? 'top-bar__nav-item--active' : ''}`}
              onClick={() => navigate('/prospect-room')}>Prospect Room</button>
            <button className={`top-bar__nav-item ${isActive('/mission-control') ? 'top-bar__nav-item--active' : ''}`}
              onClick={() => navigate('/mission-control')}>Mission Control</button>
            <button className={`top-bar__nav-item ${isActive('/agent-floor') ? 'top-bar__nav-item--active' : ''}`}
              onClick={() => navigate('/agent-floor')}>Agent Floor</button>
            <button className={`top-bar__nav-item ${isActive('/comms-hub') ? 'top-bar__nav-item--active' : ''}`}
              onClick={() => navigate('/comms-hub')}>Comms Hub</button>
          </nav>
        </div>
        <div className="top-bar__right">
          <div className="top-bar__status-group">
            <div className="sys-status"><div className="sys-status__dot sys-status__dot--green"></div>OpenClaw</div>
            <div className="sys-status"><div className="sys-status__dot sys-status__dot--green"></div>DeepSeek</div>
            <div className="sys-status"><div className="sys-status__dot sys-status__dot--amber"></div>Memory</div>
          </div>
          <div className="top-bar__status-dot"></div>
          <span className="top-bar__status-label">All Systems Nominal</span>
          <span className="top-bar__time">{timeStr}</span>
        </div>
      </header>

      {/* SIDEBAR BACKDROP (mobile overlay) */}
      {isMobile && !sidebarCollapsed && (
        <div className="sidebar-backdrop sidebar-backdrop--visible" onClick={() => setSidebarCollapsed(true)} />
      )}
      {/* SIDEBAR */}
      <aside className={sidebarClass}>
        <nav className="sidebar-nav">
          <div className="sidebar-nav__section-label">Overview</div>
          <button className={`sidebar-nav__item ${isActive('/mission-control') ? 'sidebar-nav__item--active' : ''}`}
            onClick={() => navigate('/mission-control')}>
            <span className="sidebar-nav__icon">◈</span>
            {!sidebarCollapsed && <><span className="sidebar-nav__label">Mission Control</span></>}
          </button>
          <button className={`sidebar-nav__item ${isActive('/prospect-room') ? 'sidebar-nav__item--active' : ''}`}
            onClick={() => navigate('/prospect-room')}>
            <span className="sidebar-nav__icon">◎</span>
            {!sidebarCollapsed && <><span className="sidebar-nav__label">Prospect Room</span>
            <span className="sidebar-nav__badge">{prospectCount || ''}</span></>}
          </button>
          <button className={`sidebar-nav__item ${isActive('/responses') ? 'sidebar-nav__item--active' : ''}`}
            onClick={() => navigate('/responses')} style={unreadResponseCount > 0 ? { background: 'rgba(239,68,68,.06)' } : {}}>
            <span className="sidebar-nav__icon">⬈</span>
            {!sidebarCollapsed && <><span className="sidebar-nav__label">Responses</span>
            {unreadResponseCount > 0 && <span className="sidebar-nav__badge sidebar-nav__badge--red">{unreadResponseCount}</span>}</>}
          </button>
          <button className={`sidebar-nav__item ${isActive('/agent-floor') ? 'sidebar-nav__item--active' : ''}`}
            onClick={() => navigate('/agent-floor')}>
            <span className="sidebar-nav__icon">▣</span>
            {!sidebarCollapsed && <><span className="sidebar-nav__label">Agent Floor</span>
            <span className="sidebar-nav__badge">33</span></>}
          </button>
          <button className={`sidebar-nav__item sidebar-nav__item--blocked ${isActive('/comms-hub') ? 'sidebar-nav__item--active' : ''}`}
            onClick={() => navigate('/comms-hub')}>
            <span className="sidebar-nav__icon">⚙</span>
            {!sidebarCollapsed && <><span className="sidebar-nav__label">Comms Hub</span>
            <span className="sidebar-nav__badge sidebar-nav__badge--red">1</span></>}
          </button>

          <div className="sidebar-nav__section-label">Operations</div>
          <button className={`sidebar-nav__item ${isActive('/operations-board') ? 'sidebar-nav__item--active' : ''}`}
            onClick={() => navigate('/operations-board')}>
            <span className="sidebar-nav__icon">☰</span>
            {!sidebarCollapsed && <span className="sidebar-nav__label">Operations Board</span>}
          </button>
          <button className={`sidebar-nav__item ${isActive('/pipeline') ? 'sidebar-nav__item--active' : ''}`}
            onClick={() => navigate('/pipeline')}>
            <span className="sidebar-nav__icon">⊞</span>
            {!sidebarCollapsed && <span className="sidebar-nav__label">Pipeline</span>}
          </button>
          <button className={`sidebar-nav__item ${isActive('/intelligence-center') ? 'sidebar-nav__item--active' : ''}`}
            onClick={() => navigate('/intelligence-center')}>
            <span className="sidebar-nav__icon">◉</span>
            {!sidebarCollapsed && <span className="sidebar-nav__label">Intelligence Center</span>}
          </button>
          <button className={`sidebar-nav__item ${isActive('/finance-desk') ? 'sidebar-nav__item--active' : ''}`}
            onClick={() => navigate('/finance-desk')}>
            <span className="sidebar-nav__icon">$</span>
            {!sidebarCollapsed && <span className="sidebar-nav__label">Finance Desk</span>}
          </button>

          <div className="sidebar-nav__section-label">Daily</div>
          <button className={`sidebar-nav__item ${isActive('/morning-briefing') ? 'sidebar-nav__item--active' : ''}`}
            onClick={() => navigate('/morning-briefing')}>
            <span className="sidebar-nav__icon">◆</span>
            {!sidebarCollapsed && <span className="sidebar-nav__label">Morning Briefing</span>}
          </button>
        </nav>
        <div className="sidebar-footer">
          {!sidebarCollapsed && <span className="sidebar-footer__text">Nodi AI v2.0</span>}
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content" style={{ padding: 0 }}>
        <Routes>
          <Route path="/" element={<MissionControl />} />
          <Route path="/mission-control" element={<MissionControl />} />
          <Route path="/prospect-room" element={<ProspectRoom />} />
          <Route path="/responses" element={<Responses />} />
          <Route path="/agent-floor" element={<AgentFloor />} />
          <Route path="/comms-hub" element={<CommunicationsHub />} />
          <Route path="/operations-board" element={<OperationsBoard />} />
          <Route path="/pipeline" element={<Pipeline />} />
          <Route path="/intelligence-center" element={<IntelligenceCenter />} />
          <Route path="/finance-desk" element={<FinanceDesk />} />
          <Route path="/morning-briefing" element={<MorningBriefing />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
