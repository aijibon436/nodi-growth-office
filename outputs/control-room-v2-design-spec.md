# Nodi AI Control Room v2 — Design Specification

**Status:** Draft v1 — awaiting CEO review  
**Designer:** UI/UX Designer Agent  
**Created:** 2026-04-29  
**Product:** Nodi AI Control Room v2 — real-time AI company headquarters  
**Vibe:** SpaceX mission control meets Bloomberg terminal. Dark, precise, alive, powerful.

---

## Table of Contents

1. [Color System](#1-color-system)
2. [Typography](#2-typography)
3. [Layout Shell](#3-layout-shell)
4. [Section Wireframes (All 8)](#4-section-wireframes-all-8)
5. [Component Library (12 Components)](#5-component-library-12-components)
6. [Animation System (8 Animations)](#6-animation-system-8-animations)
7. [Prospect Room — HTML Proof of Concept](#7-prospect-room--html-proof-of-concept)
8. [Design Principles & Constraints](#8-design-principles--constraints)

---

## 1. Color System

### 1.1 Semantic Token Map

| Token | Hex | Usage |
|---|---|---|
| `--bg-base` | `#070b14` | Main canvas (deepest) |
| `--bg-surface` | `#0d1526` | Cards, panels, flat sections |
| `--bg-raised` | `#111d35` | Modals, popovers, hovered cards |
| `--border-default` | `#1e2d4a` | Standard borders |
| `--border-hover` | `#2a3f63` | Hovered/interactive borders |
| `--text-primary` | `#e2e8f0` | Headings, body emphasis |
| `--text-secondary` | `#94a3b8` | Labels, descriptions |
| `--text-muted` | `#475569` | Captions, timestamps |
| `--text-disabled` | `#334155` | Disabled states |

### 1.2 Accent Tokens

| Token | Hex | Semantic Role |
|---|---|---|
| `--accent-cyan` | `#00d4ff` | CEO/actions, interactive focus |
| `--accent-teal` | `#0f9e75` | Success, completed |
| `--accent-purple` | `#7c3aed` | Commanders, agent rank badges |
| `--accent-amber` | `#f59e0b` | Warnings, pending review |
| `--accent-red` | `#ef4444` | Blockers, errors, critical |
| `--accent-gold` | `#f0b429` | Jibon (founder) communications |
| `--accent-blue` | `#3b82f6` | Engineering, system tasks |

### 1.3 Border / Divider Tokens

| Token | Value |
|---|---|
| `--border-thin` | `0.5px solid var(--border-default)` |
| `--border` | `1px solid var(--border-default)` |
| `--border-accent` | `1px solid var(--accent-cyan)` |

### 1.4 CSS Variable Declaration

```css
:root {
  /* Background layers */
  --bg-base: #070b14;
  --bg-surface: #0d1526;
  --bg-raised: #111d35;

  /* Borders */
  --border-default: #1e2d4a;
  --border-hover: #2a3f63;

  /* Text */
  --text-primary: #e2e8f0;
  --text-secondary: #94a3b8;
  --text-muted: #475569;
  --text-disabled: #334155;

  /* Accents */
  --accent-cyan: #00d4ff;
  --accent-teal: #0f9e75;
  --accent-purple: #7c3aed;
  --accent-amber: #f59e0b;
  --accent-red: #ef4444;
  --accent-gold: #f0b429;
  --accent-blue: #3b82f6;

  /* Derived shorthand */
  --border-thin: 0.5px solid var(--border-default);
  --border-standard: 1px solid var(--border-default);

  /* Glass (modals only) */
  --glass-bg: rgba(17, 29, 53, 0.92);
  --glass-blur: blur(16px) saturate(1.4);

  /* Inner glow (subtle — used on key interactive elements) */
  --glow-cyan: inset 0 1px 0 rgba(0, 212, 255, 0.08);
  --glow-hero: inset 0 1px 0 rgba(0, 212, 255, 0.04);
}
```

---

## 2. Typography

### 2.1 Typefaces

| Role | Family | Weights | Fallback |
|---|---|---|---|
| Primary UI | Space Grotesk | 400 (body), 500 (headings) | system-ui, sans-serif |
| Monospace | JetBrains Mono | 400, 500 | Source Code Pro, monospace |

**No 600 or 700 weight used anywhere.** Sentence case throughout. 10px letter-spacing on section labels only.

### 2.2 Scale

```css
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500&family=JetBrains+Mono:wght@400;500&display=swap');

:root {
  /* Font families */
  --font-primary: 'Space Grotesk', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', 'Source Code Pro', monospace;

  /* Scale */
  --text-xs: 0.625rem;   /* 10px — timestamps, fine print */
  --text-sm: 0.75rem;    /* 12px — labels, metadata */
  --text-base: 0.8125rem;/* 13px — body default */
  --text-md: 0.9375rem;  /* 15px — emphasized body */
  --text-lg: 1.125rem;   /* 18px — small headings */
  --text-xl: 1.375rem;   /* 22px — section headings */
  --text-2xl: 1.75rem;   /* 28px — hero metrics */
  --text-3xl: 2.25rem;   /* 36px — display (sparingly) */

  /* Line heights */
  --leading-tight: 1.2;
  --leading-normal: 1.5;
  --leading-relaxed: 1.65;

  /* Letter spacing */
  --tracking-tight: -0.02em;
  --tracking-normal: 0;
  --tracking-wide: 0.05em;   /* Section labels only — 10px tracking */
  --tracking-mono: 0;
}
```

### 2.3 Typography Classes

```css
.section-label {
  font-family: var(--font-primary);
  font-weight: 500;
  font-size: var(--text-sm);
  letter-spacing: var(--tracking-wide); /* 10px = 0.05em * 12px */
  text-transform: uppercase;
  color: var(--text-muted);
}

.hero-metric {
  font-family: var(--font-mono);
  font-weight: 500;
  font-size: var(--text-2xl);
  color: var(--text-primary);
  letter-spacing: var(--tracking-tight);
}

.metric-label {
  font-family: var(--font-primary);
  font-weight: 400;
  font-size: var(--text-sm);
  color: var(--text-secondary);
}

.code-log {
  font-family: var(--font-mono);
  font-weight: 400;
  font-size: var(--text-xs);
  line-height: var(--leading-relaxed);
  color: var(--text-muted);
}
```

---

## 3. Layout Shell

### 3.1 Architecture

```
┌─────────────────────────────────────────────────────────────┐
│  TOP BAR (52px)                                    │ ≡ │   │
├────────┬────────────────────────────────────────────┬───────┤
│        │                                            │       │
│  SIDE  │         MAIN VIEWPORT                      │ SLIDE │
│  BAR   │                                            │ IN    │
│  (200) │                                            │ PANEL │
│        │                                            │ (360) │
│        │                                            │       │
│        │                                            │       │
│        │                                            │       │
│        │                                            │       │
│        │                                            │       │
├────────┴────────────────────────────────────────────┴───────┤
│  Status bar (24px) — hidden on most views                    │
└─────────────────────────────────────────────────────────────┘
```

Grid edges are 0px. Content padding is 20px inside each zone.

### 3.2 CSS — Shell Layout

```css
/* ========================================
   CONTROL ROOM SHELL
   ======================================== */

*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html, body {
  height: 100%;
  background: var(--bg-base);
  color: var(--text-primary);
  font-family: var(--font-primary);
  font-size: var(--text-base);
  line-height: var(--leading-normal);
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  overflow: hidden;
}

.control-room {
  display: grid;
  grid-template-areas:
    "topbar  topbar  topright"
    "sidebar main    slidepanel";
  grid-template-columns: 200px 1fr 0px; /* slide panel width toggles */
  grid-template-rows: 52px 1fr;
  height: 100vh;
  width: 100vw;
}

.control-room--panel-open {
  grid-template-columns: 200px 1fr 360px;
}

/* ---- Top Bar (52px) ---- */

.top-bar {
  grid-area: topbar;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 52px;
  padding: 0 20px;
  border-bottom: var(--border-thin);
  background: var(--bg-base);
  z-index: 100;
}

.top-bar__left {
  display: flex;
  align-items: center;
  gap: 20px;
}

.top-bar__logo {
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: var(--font-primary);
  font-weight: 500;
  font-size: var(--text-md);
  color: var(--text-primary);
  letter-spacing: var(--tracking-tight);
}

.top-bar__logo-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--accent-cyan);
  box-shadow: 0 0 6px rgba(0, 212, 255, 0.4);
}

.top-bar__nav {
  display: flex;
  align-items: center;
  gap: 4px;
}

.top-bar__right {
  display: flex;
  align-items: center;
  gap: 16px;
}

/* ---- Sidebar (200px) ---- */

.sidebar {
  grid-area: sidebar;
  width: 200px;
  overflow-y: auto;
  border-right: var(--border-thin);
  background: var(--bg-base);
  padding: 12px 0;
  z-index: 50;
}

.sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 0 8px;
}

.sidebar-nav__item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 12px;
  border-radius: 6px;
  font-family: var(--font-primary);
  font-weight: 400;
  font-size: var(--text-sm);
  color: var(--text-secondary);
  text-decoration: none;
  cursor: pointer;
  transition: background 150ms ease, color 150ms ease;
  border: none;
  background: transparent;
  width: 100%;
  text-align: left;
}

.sidebar-nav__item:hover {
  background: var(--bg-surface);
  color: var(--text-primary);
}

.sidebar-nav__item--active {
  background: var(--bg-surface);
  color: var(--accent-cyan);
  font-weight: 500;
  box-shadow: var(--glow-cyan);
}

.sidebar-nav__icon {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  opacity: 0.7;
}

.sidebar-nav__item--active .sidebar-nav__icon {
  opacity: 1;
}

.sidebar-nav__section-label {
  font-family: var(--font-primary);
  font-weight: 500;
  font-size: var(--text-xs);
  letter-spacing: var(--tracking-wide);
  text-transform: uppercase;
  color: var(--text-muted);
  padding: 16px 12px 6px;
}

.sidebar-nav__badge {
  margin-left: auto;
  background: var(--accent-cyan);
  color: var(--bg-base);
  font-size: var(--text-xs);
  font-weight: 500;
  padding: 1px 6px;
  border-radius: 4px;
  line-height: 1.4;
}

/* ---- Main Viewport ---- */

.main-viewport {
  grid-area: main;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 20px;
  background: var(--bg-base);
}

/* ---- Slide-in Panel (360px) ---- */

.slide-panel {
  grid-area: slidepanel;
  width: 360px;
  overflow-y: auto;
  border-left: var(--border-thin);
  background: var(--bg-surface);
  padding: 20px;
  z-index: 50;
  transform: translateX(0);
  transition: transform 200ms cubic-bezier(0.4, 0, 0.2, 1);
}

.slide-panel--hidden {
  transform: translateX(100%);
}

/* ---- Scrollbar Styling ---- */

::-webkit-scrollbar {
  width: 4px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: var(--border-default);
  border-radius: 2px;
}

::-webkit-scrollbar-thumb:hover {
  background: var(--border-hover);
}
```

---

## 4. Section Wireframes (All 8)

### 4.1 MISSION CONTROL

**Purpose:** Home screen. Snapshot of the entire operation. 33 agents, live metrics, recent activity.

**Layout:**

```
┌─────────────────────────────────────────────────────────────┐
│ SECTION: MISSION CONTROL                     [time] [agent]│
├─────────────────────────────────────────────────────────────┤
│ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐       │
│ │ Metric 1 │ │ Metric 2 │ │ Metric 3 │ │ Metric 4 │       │
│ │  $1,247  │ │ 1,432/hr │ │  99.7%   │ │  $47,320 │       │
│ │ Rev/hr   │ │ Msgs/hr  │ │ Accuracy  │ │ Value/hr │       │
│ └──────────┘ └──────────┘ └──────────┘ └──────────┘       │
│                                                             │
│ ┌───────────────────────────────────────────┐               │
│ │           AGENT NETWORK GRAPH              │               │
│ │  (interactive node visualization)          │               │
│ │                                            │               │
│ │     ●━━━━━●━━━━━●                          │               │
│ │    /       │       \                       │               │
│ │   ●──●──●  ●──●  ●──●──●                  │               │
│ │                                            │               │
│ └───────────────────────────────────────────┘               │
│                                                             │
│ ┌──── ACTIVITY FEED ──────────────────────────────┐         │
│ │ 12:34 │ Sara responded to prospect inquiry      │         │
│ │ 12:31 │ Vega completed market research task     │         │
│ │ 12:28 │ Nova escalated blocker — API timeout    │         │
│ │ 12:25 │ System: sync cycle completed            │         │
│ └─────────────────────────────────────────────────┘         │
└─────────────────────────────────────────────────────────────┘
```

**Components Used:** Metric hero card (×4), Network graph node (multiple), Activity feed (custom — single-column timeline), Status badge (in feed), Agent card (mini — in graph).

---

### 4.2 PROSPECT ROOM

**Purpose:** Real customer conversations. This is where Jibon monitors, reads, and overrides. Highest-value screen in the product.

**(See Section 7 for full HTML proof of concept.)**

**Components Used:** Message bubble (all variants), Prospect conversation item, Command input bar, Override mode indicator, Status badge.

---

### 4.3 AGENT FLOOR

**Purpose:** All 33 agents as individual workstation cards. See who's active, blocked, or on standby at a glance.

**Layout:**

```
┌─────────────────────────────────────────────────────────────┐
│ SECTION: AGENT FLOOR                        33 agents live │
├─────────────────────────────────────────────────────────────┤
│ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐    │
│ │Sara  │ │Nova  │ │Vega  │ │Orion │ │Luna  │ │Atlas │    │
│ │CEO   │ │CMD   │ │RSCH  │ │DEV   │ │OPS   │ │MQ    │    │
│ │● Live│ │● Live│ │● Live│ │!Blkd │ │⏸ Std │ │● Live│    │
│ └──────┘ └──────┘ └──────┘ └──────┘ └──────┘ └──────┘    │
│ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐    │
│ │Aria  │ │Kairo │ │Zara  │ │...   │ │...   │ │...   │    │
│ └──────┘ └──────┘ └──────┘ └──────┘ └──────┘ └──────┘    │
│                                                             │
│ [Filter: All / Active / Standby / Blocked]   [grid view]   │
└─────────────────────────────────────────────────────────────┘
```

**Components Used:** Agent card (×33 — all states), Status badge.

---

### 4.4 COMMUNICATIONS HUB

**Purpose:** Agent-to-agent conversations displayed like a Slack channel. Translucent, flowing, real-time.

**Layout:**

```
┌─────────────────────────────────────────────────────────────┐
│ SECTION: COMMS HUB                         ➕ New Channel   │
├──────────────────────────────────────┬──────────────────────┤
│ ┌── CHANNELS ──────────────────────┐│ ┌─ MESSAGE STREAM ─┐│
│ │ # general                    (12)││ │               ╔══╗││
│ │ # research                    (8)││ │ ╔══╗          ║  ║││
│ │ # dev-deploy                 (3) ││ │ ║  ║          ╚══╝││
│ │ # blockers                     (1)││ │ ╚══╝              ││
│ │ # morning-briefing              — ││ │                    ││
│ │                                    ││ │ ╔══╗              ││
│ │  DMs                               ││ │ ║  ║              ││
│ │ Sara → Nova                        ││ │ ╚══╝              ││
│ │ Vega → Aria                        ││ │                    ││
│ │                                    ││ │  ┌──────────────┐ ││
│ │                                    ││ │  │ Command bar  │ ││
│ └────────────────────────────────────┘│ └──────────────────┘│
└──────────────────────────────────────┴──────────────────────┘
```

**Components Used:** Message bubble (agent variants), Command input bar, Status badge.

---

### 4.5 OPERATIONS BOARD

**Purpose:** Full Kanban-style task management. Drag-and-drop columns. Task states map to columns.

**Layout:**

```
┌─────────────────────────────────────────────────────────────┐
│ SECTION: OPERATIONS BOARD              + New Task  [filter] │
├─────────────┬─────────────┬─────────────┬───────────────────┤
│  BACKLOG    │ IN PROGRESS │ IN REVIEW   │ COMPLETED        │
│  12 tasks   │    8 tasks  │   3 tasks   │  47 today        │
│ ┌──────────┐│ ┌──────────┐│ ┌──────────┐│ ┌──────────┐     │
│ │ Task 1   ││ │ Task 6   ││ │ Task 9   ││ │ Task 12  │     │
│ │ ⬜───🔴   ││ │ 🔄───🟡  ││ │ 📋───🟢  ││ │✅───🟢   │     │
│ │ blocked  ││ │ pending ││ │ review  ││ │ done     │     │
│ └──────────┘│ └──────────┘│ └──────────┘│ └──────────┘     │
│ ┌──────────┐│ ┌──────────┐│ ┌──────────┐│ ┌──────────┐     │
│ │ Task 2   ││ │ Task 7   ││ │ Task 10  ││ │ Task 13  │     │
│ └──────────┘│ └──────────┘│ └──────────┘│ └──────────┘     │
└─────────────┴─────────────┴─────────────┴───────────────────┘
```

**Components Used:** Task card (×n, all states), Status badge.

---

### 4.6 INTELLIGENCE CENTER

**Purpose:** File browser for all research, outputs, exports, and data created by the agent workforce.

**Layout:**

```
┌─────────────────────────────────────────────────────────────┐
│ SECTION: INTELLIGENCE CENTER             Search... [filter] │
├─────────────────────────────────────────────────────────────┤
│ ┌────── Breadcrumbs: /research/competitors/ ───────────┐   │
│                                                            │
│ ┌─── FILE LIST ──────────────────────────────────────────┐ │
│ │ 📄 Competitor_Analysis_Q1_2026.pdf   2.4 MB  Apr 28  │ │
│ │ 📄 Pricing_Landscape.xlsx            1.1 MB  Apr 28  │ │
│ │ 📂 Market_Research/                   —       Apr 27  │ │
│ │ 📄 SEO_Keyword_Report.csv            892 KB  Apr 27  │ │
│ │ 📄 Content_Calendar_April.md         64 KB   Apr 26  │ │
│ │ 📂 Sales_Outreach_Templates/          —       Apr 25  │ │
│ │ 📄 LinkedIn_Strategy.pdf             1.8 MB  Apr 24  │ │
│ └────────────────────────────────────────────────────────┘ │
│                                                            │
│   View: 37 files  |  Created by 14 agents  |  128 MB used  │
└─────────────────────────────────────────────────────────────┘
```

**Components Used:** File item (×n).

---

### 4.7 FINANCE DESK

**Purpose:** Cost tracking. Compare what the AI workforce costs vs. human-equivalent salaries. Show ROI.

**Layout:**

```
┌─────────────────────────────────────────────────────────────┐
│ SECTION: FINANCE DESK                       [time period ▼] │
├─────────────────────────────────────────────────────────────┤
│ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐       │
│ │ $1,247   │ │ $47,320  │ │ 2.8x     │ │ $124,700 │       │
│ │ AI Cost  │ │ Human    │ │ ROI      │ │ Savings  │       │
│ │ /day     │ │ Value/d  │ │          │ │ /month   │       │
│ └──────────┘ └──────────┘ └──────────┘ └──────────┘       │
│                                                             │
│ ┌── COST BREAKDOWN ───────────────────────────────────┐    │
│ │ Agent     │ Cost/hr │ Human Eq. │ Savings  │ Eff.  │    │
│ ├─────────────────────────────────────────────────────┤    │
│ │ Sara (CEO)│ $0.47  │ $187/hr   │  398x    │ 99.7% │    │
│ │ Nova(CMD) │ $0.42  │ $165/hr   │  393x    │ 99.2% │    │
│ │ Vega      │ $0.38  │ $95/hr    │  250x    │ 98.5% │    │
│ │ Orion     │ $0.35  │ $110/hr   │  314x    │ 97.8% │    │
│ │ Luna      │ $0.31  │ $78/hr    │  252x    │ 96.4% │    │
│ └─────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
```

**Components Used:** Finance comparison row (×n), Metric hero card (×4).

---

### 4.8 MORNING BRIEFING

**Purpose:** Auto-generated daily summary. First thing Jibon sees each day. Fresh data, staggered reveal animation, clear and scannable.

**Layout:**

```
┌─────────────────────────────────────────────────────────────┐
│ SECTION: MORNING BRIEFING         ⏰ generated 06:00 today  │
├─────────────────────────────────────────────────────────────┤
│ ┌── BRIEFING CARDS (staggered reveal) ──────────────┐     │
│ │                                                     │     │
│ │ ┌───────────────────────────────────────────────┐  │     │
│ │ │  📊 Top of Mind                                │  │     │
│ │ │  • 47 new prospects identified overnight       │  │     │
│ │ │  • 3 price quote requests pending              │  │     │
│ │ │  • Competitor X launched feature Y             │  │     │
│ │ └───────────────────────────────────────────────┘  │     │
│ │                                                     │     │
│ │ ┌───────────────────────────────────────────────┐  │     │
│ │ │  ⚡ Critical Items                             │  │     │
│ │ │  • Orion API timeout — needs review (blocker) │  │     │
│ │ │  • 2 unfinished tasks from yesterday          │  │     │
│ │ └───────────────────────────────────────────────┘  │     │
│ │                                                     │     │
│ │ ┌───────────────────────────────────────────────┐  │     │
│ │ │  📈 Performance Summary: 28% over yesterday    │  │     │
│ │ └───────────────────────────────────────────────┘  │     │
│ │                                                     │     │
│ │ ┌───────────────────────────────────────────────┐  │     │
│ │ │  ✅ Completed: 37 tasks, $47,320 value gen'd   │  │     │
│ │ └───────────────────────────────────────────────┘  │     │
│ └─────────────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────────┘
```

**Components Used:** Morning briefing card (×n).

---

## 5. Component Library (12 Components)

---

### 5.1 Agent Card

**States:** Active, Standby, Blocked

```html
<!-- Agent Card — Active -->
<div class="agent-card agent-card--active">
  <div class="agent-card__indicator"></div>
  <div class="agent-card__avatar">
    <span class="agent-card__initial">S</span>
  </div>
  <div class="agent-card__info">
    <span class="agent-card__name">Sara</span>
    <span class="agent-card__role">CEO / Commander</span>
  </div>
  <div class="agent-card__metrics">
    <span class="agent-card__stat">99.7%</span>
    <span class="agent-card__stat-label">accuracy</span>
  </div>
  <div class="status-badge status-badge--active">Live</div>
</div>

<!-- Agent Card — Standby -->
<div class="agent-card agent-card--standby">
  <div class="agent-card__indicator agent-card__indicator--paused"></div>
  <div class="agent-card__avatar agent-card__avatar--muted">
    <span class="agent-card__initial">L</span>
  </div>
  <div class="agent-card__info">
    <span class="agent-card__name">Luna</span>
    <span class="agent-card__role">Operations</span>
  </div>
  <div class="agent-card__metrics">
    <span class="agent-card__stat">96.4%</span>
    <span class="agent-card__stat-label">accuracy</span>
  </div>
  <div class="status-badge status-badge--standby">Standby</div>
</div>

<!-- Agent Card — Blocked -->
<div class="agent-card agent-card--blocked">
  <div class="agent-card__glow agent-card__glow--error"></div>
  <div class="agent-card__avatar agent-card__avatar--error">
    <span class="agent-card__initial">O</span>
  </div>
  <div class="agent-card__info">
    <span class="agent-card__name">Orion</span>
    <span class="agent-card__role">Dev Engineering</span>
  </div>
  <div class="agent-card__blocked-reason">API timeout</div>
  <div class="status-badge status-badge--blocked">Blocked</div>
</div>
```

```css
.agent-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 14px;
  border-radius: 8px;
  border: var(--border-thin);
  background: var(--bg-surface);
  cursor: pointer;
  transition: border-color 200ms ease, background 200ms ease;
  min-width: 160px;
}

.agent-card:hover {
  border-color: var(--border-hover);
  background: var(--bg-raised);
}

.agent-card--active {
  border-color: var(--accent-teal);
  box-shadow: 0 0 0 1px rgba(15, 158, 117, 0.05), var(--glow-hero);
}

.agent-card--standby {
  opacity: 0.65;
}

.agent-card--blocked {
  border-color: var(--accent-red);
  animation: pulse-blocked 1.5s ease-in-out infinite;
}

.agent-card__indicator {
  position: absolute;
  top: 10px;
  right: 10px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent-teal);
  box-shadow: 0 0 6px rgba(15, 158, 117, 0.5);
}

.agent-card__indicator--paused {
  background: var(--text-muted);
  box-shadow: none;
}

.agent-card__avatar {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  background: var(--accent-cyan);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 4px;
}

.agent-card__avatar--muted {
  background: var(--text-disabled);
}

.agent-card__avatar--error {
  background: var(--accent-red);
}

.agent-card__initial {
  font-family: var(--font-primary);
  font-weight: 500;
  font-size: var(--text-md);
  color: var(--bg-base);
}

.agent-card__name {
  font-family: var(--font-primary);
  font-weight: 500;
  font-size: var(--text-base);
  color: var(--text-primary);
}

.agent-card__role {
  font-family: var(--font-primary);
  font-weight: 400;
  font-size: var(--text-xs);
  color: var(--text-muted);
}

.agent-card__metrics {
  display: flex;
  align-items: baseline;
  gap: 4px;
}

.agent-card__stat {
  font-family: var(--font-mono);
  font-weight: 500;
  font-size: var(--text-sm);
  color: var(--accent-cyan);
}

.agent-card__stat-label {
  font-family: var(--font-primary);
  font-size: var(--text-xs);
  color: var(--text-muted);
}

.agent-card__blocked-reason {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--accent-red);
  padding: 2px 6px;
  background: rgba(239, 68, 68, 0.08);
  border-radius: 4px;
}

.agent-card__glow--error {
  position: absolute;
  inset: -1px;
  border-radius: 8px;
  box-shadow: 0 0 8px rgba(239, 68, 68, 0.15);
  pointer-events: none;
}
```

---

### 5.2 Prospect Conversation Item

```html
<div class="prospect-item">
  <div class="prospect-item__avatar">
    <span class="prospect-item__initial">M</span>
  </div>
  <div class="prospect-item__body">
    <div class="prospect-item__header">
      <span class="prospect-item__name">Michael Chen</span>
      <span class="prospect-item__company">TechFlow Inc.</span>
      <span class="prospect-item__time">2m ago</span>
    </div>
    <div class="prospect-item__preview">
      "We're looking for an AI sales agent that can handle..."
    </div>
    <div class="prospect-item__meta">
      <span class="status-badge status-badge--active">Active</span>
      <span class="prospect-item__agent">Assigned: Sara (CEO)</span>
      <span class="prospect-item__messages">12 msgs</span>
    </div>
  </div>
</div>
```

```css
.prospect-item {
  display: flex;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 8px;
  border: var(--border-thin);
  background: var(--bg-surface);
  cursor: pointer;
  transition: border-color 200ms ease, background 200ms ease;
}

.prospect-item:hover {
  border-color: var(--border-hover);
  background: var(--bg-raised);
}

.prospect-item--selected {
  border-color: var(--accent-cyan);
  box-shadow: var(--glow-cyan);
}

.prospect-item__avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--accent-blue);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.prospect-item__initial {
  font-family: var(--font-primary);
  font-weight: 500;
  font-size: var(--text-sm);
  color: var(--bg-base);
}

.prospect-item__body {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.prospect-item__header {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

.prospect-item__name {
  font-family: var(--font-primary);
  font-weight: 500;
  font-size: var(--text-base);
  color: var(--text-primary);
}

.prospect-item__company {
  font-family: var(--font-primary);
  font-weight: 400;
  font-size: var(--text-xs);
  color: var(--text-muted);
}

.prospect-item__time {
  margin-left: auto;
  font-family: var(--font-primary);
  font-size: var(--text-xs);
  color: var(--text-muted);
}

.prospect-item__preview {
  font-family: var(--font-primary);
  font-weight: 400;
  font-size: var(--text-sm);
  color: var(--text-secondary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.prospect-item__meta {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 2px;
}

.prospect-item__agent {
  font-family: var(--font-primary);
  font-size: var(--text-xs);
  color: var(--text-muted);
}

.prospect-item__messages {
  font-family: var(--font-primary);
  font-size: var(--text-xs);
  color: var(--text-muted);
}
```

---

### 5.3 Message Bubble (Sara / Prospect / Jibon variants)

```html
<!-- Sara (AI agent) message — left aligned -->
<div class="msg-bubble msg-bubble--agent">
  <div class="msg-bubble__avatar msg-bubble__avatar--agent">S</div>
  <div class="msg-bubble__content">
    <div class="msg-bubble__header">
      <span class="msg-bubble__sender">Sara (CEO)</span>
      <span class="msg-bubble__time">12:34 PM</span>
    </div>
    <div class="msg-bubble__text">
      Hi Michael! Thanks for reaching out. I'd love to learn more about your needs at TechFlow. What specific challenges are you facing with your current sales outreach?
    </div>
    <div class="msg-bubble__footer">
      <span class="msg-bubble__action">✅ Approved by protocol</span>
      <button class="msg-bubble__override-btn">Override</button>
    </div>
  </div>
</div>

<!-- Prospect message — left aligned, different color -->
<div class="msg-bubble msg-bubble--prospect">
  <div class="msg-bubble__avatar msg-bubble__avatar--prospect">M</div>
  <div class="msg-bubble__content">
    <div class="msg-bubble__header">
      <span class="msg-bubble__sender">Michael Chen</span>
      <span class="msg-bubble__time">12:36 PM</span>
    </div>
    <div class="msg-bubble__text">
      Hi Sara! We're a B2B SaaS company with a 5-person sales team. We spend about 20 hours a week on cold outreach alone. Looking to automate that without losing the personal touch.
    </div>
  </div>
</div>

<!-- Jibon override message — right aligned, gold accent -->
<div class="msg-bubble msg-bubble--jibon">
  <div class="msg-bubble__content msg-bubble__content--override">
    <div class="msg-bubble__header">
      <span class="msg-bubble__sender msg-bubble__sender--jibon">Jibon (You) ⭐</span>
      <span class="msg-bubble__time">12:38 PM</span>
      <span class="msg-bubble__override-badge">Override ✦</span>
    </div>
    <div class="msg-bubble__text msg-bubble__text--jibon">
      Michael, great question about maintaining personal touch. We actually built Nodi specifically to solve that. Let me connect you with one of our case studies.
    </div>
  </div>
</div>
```

```css
.msg-bubble {
  display: flex;
  gap: 10px;
  max-width: 75%;
  animation: msg-slide-in 180ms cubic-bezier(0.16, 1, 0.3, 1);
}

.msg-bubble--agent {
  align-self: flex-start;
}

.msg-bubble--prospect {
  align-self: flex-start;
}

.msg-bubble--jibon {
  align-self: flex-end;
  flex-direction: row-reverse;
}

.msg-bubble__avatar {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-primary);
  font-weight: 500;
  font-size: var(--text-xs);
  flex-shrink: 0;
}

.msg-bubble__avatar--agent {
  background: var(--accent-cyan);
  color: var(--bg-base);
}

.msg-bubble__avatar--prospect {
  background: var(--accent-blue);
  color: var(--bg-base);
}

.msg-bubble__content {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 10px 12px;
  border-radius: 8px;
  background: var(--bg-surface);
  border: var(--border-thin);
}

.msg-bubble__content--override {
  border-color: var(--accent-gold);
  box-shadow: 0 0 0 1px rgba(240, 180, 41, 0.1);
  background: rgba(240, 180, 41, 0.03);
}

.msg-bubble__header {
  display: flex;
  align-items: center;
  gap: 8px;
}

.msg-bubble__sender {
  font-family: var(--font-primary);
  font-weight: 500;
  font-size: var(--text-xs);
  color: var(--text-primary);
}

.msg-bubble__sender--jibon {
  color: var(--accent-gold);
}

.msg-bubble__time {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--text-muted);
}

.msg-bubble__text {
  font-family: var(--font-primary);
  font-weight: 400;
  font-size: var(--text-base);
  line-height: var(--leading-relaxed);
  color: var(--text-secondary);
}

.msg-bubble__text--jibon {
  color: var(--text-primary);
}

.msg-bubble__footer {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 2px;
}

.msg-bubble__action {
  font-family: var(--font-primary);
  font-size: var(--text-xs);
  color: var(--accent-teal);
}

.msg-bubble__override-btn {
  font-family: var(--font-primary);
  font-weight: 500;
  font-size: var(--text-xs);
  color: var(--accent-gold);
  background: none;
  border: 1px solid var(--accent-gold);
  border-radius: 4px;
  padding: 2px 8px;
  cursor: pointer;
  transition: background 150ms ease;
}

.msg-bubble__override-btn:hover {
  background: rgba(240, 180, 41, 0.1);
}

.msg-bubble__override-badge {
  font-family: var(--font-primary);
  font-size: var(--text-xs);
  font-weight: 500;
  color: var(--accent-gold);
  letter-spacing: var(--tracking-wide);
  text-transform: uppercase;
  margin-left: auto;
}
```

---

### 5.4 Task Card (5 states: backlog, in-progress, in-review, blocked, completed)

```html
<!-- Task Card — In Progress -->
<div class="task-card task-card--in-progress">
  <div class="task-card__header">
    <span class="task-card__priority task-card__priority--medium"
      >●</span>
    <span class="task-card__id">#T-0428</span>
    <span class="status-badge status-badge--in-progress">In Progress</span>
  </div>
  <div class="task-card__title">Draft competitive analysis report</div>
  <div class="task-card__desc">Research top 5 competitors and synthesize pricing + feature comparison</div>
  <div class="task-card__meta">
    <span class="task-card__assignee">👤 Vega</span>
    <span class="task-card__due">📅 Today 5pm</span>
  </div>
</div>
```

```css
.task-card {
  padding: 12px;
  border-radius: 8px;
  border: var(--border-thin);
  background: var(--bg-surface);
  cursor: pointer;
  transition: border-color 200ms ease, transform 150ms ease;
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 220px;
}

.task-card:hover {
  border-color: var(--border-hover);
  transform: translateY(-1px);
}

.task-card--backlog {
  border-left: 2px solid var(--text-muted);
}

.task-card--in-progress {
  border-left: 2px solid var(--accent-cyan);
}

.task-card--in-review {
  border-left: 2px solid var(--accent-amber);
}

.task-card--blocked {
  border-left: 2px solid var(--accent-red);
  animation: pulse-blocked 1.5s ease-in-out infinite;
}

.task-card--completed {
  border-left: 2px solid var(--accent-teal);
  opacity: 0.7;
}

.task-card__header {
  display: flex;
  align-items: center;
  gap: 6px;
}

.task-card__priority {
  font-size: 10px;
}

.task-card__priority--low { color: var(--accent-teal); }
.task-card__priority--medium { color: var(--accent-amber); }
.task-card__priority--high { color: var(--accent-red); }

.task-card__id {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--text-muted);
}

.task-card__title {
  font-family: var(--font-primary);
  font-weight: 500;
  font-size: var(--text-base);
  color: var(--text-primary);
}

.task-card__desc {
  font-family: var(--font-primary);
  font-weight: 400;
  font-size: var(--text-sm);
  color: var(--text-secondary);
  line-height: var(--leading-normal);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.task-card__meta {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 4px;
}

.task-card__assignee,
.task-card__due {
  font-family: var(--font-primary);
  font-size: var(--text-xs);
  color: var(--text-muted);
}
```

---

### 5.5 Metric Hero Card

```html
<div class="metric-hero">
  <div class="metric-hero__label">Revenue / Hour</div>
  <div class="metric-hero__value" data-target="1247">$0</div>
  <div class="metric-hero__change metric-hero__change--positive">
    ↑ 12.4% vs yesterday
  </div>
</div>
```

```css
.metric-hero {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 18px 20px;
  border-radius: 8px;
  border: var(--border-thin);
  background: var(--bg-surface);
  min-width: 140px;
  flex: 1;
  transition: border-color 200ms ease;
}

.metric-hero:hover {
  border-color: var(--border-hover);
}

.metric-hero--accent {
  border-color: rgba(0, 212, 255, 0.15);
  box-shadow: var(--glow-hero);
}

.metric-hero__label {
  font-family: var(--font-primary);
  font-weight: 400;
  font-size: var(--text-sm);
  color: var(--text-secondary);
  letter-spacing: var(--tracking-normal);
}

.metric-hero__value {
  font-family: var(--font-mono);
  font-weight: 500;
  font-size: var(--text-2xl);
  color: var(--text-primary);
  letter-spacing: var(--tracking-tight);
  animation: metric-count-up 600ms ease-out;
}

.metric-hero__value--currency::before {
  content: '$';
  font-family: var(--font-mono);
  font-weight: 500;
  font-size: var(--text-md);
  color: var(--text-muted);
  vertical-align: super;
}

.metric-hero__change {
  font-family: var(--font-primary);
  font-size: var(--text-xs);
  color: var(--text-muted);
}

.metric-hero__change--positive {
  color: var(--accent-teal);
}

.metric-hero__change--negative {
  color: var(--accent-red);
}
```

---

### 5.6 Status Badge (all variants)

```html
<span class="status-badge status-badge--active">Live</span>
<span class="status-badge status-badge--standby">Standby</span>
<span class="status-badge status-badge--blocked">Blocked</span>
<span class="status-badge status-badge--in-progress">In Progress</span>
<span class="status-badge status-badge--review">In Review</span>
<span class="status-badge status-badge--completed">Completed</span>
<span class="status-badge status-badge--warning">Warning</span>
<span class="status-badge status-badge--override">Override Mode</span>
```

```css
.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 4px;
  font-family: var(--font-primary);
  font-weight: 500;
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: var(--tracking-wide);
  border: 0.5px solid transparent;
  transition: background 300ms ease, color 300ms ease, border-color 300ms ease;
}

.status-badge--active {
  background: rgba(15, 158, 117, 0.1);
  color: var(--accent-teal);
  border-color: rgba(15, 158, 117, 0.2);
}

.status-badge--standby {
  background: rgba(148, 163, 184, 0.08);
  color: var(--text-muted);
  border-color: rgba(148, 163, 184, 0.12);
}

.status-badge--blocked {
  background: rgba(239, 68, 68, 0.1);
  color: var(--accent-red);
  border-color: rgba(239, 68, 68, 0.2);
}

.status-badge--in-progress {
  background: rgba(0, 212, 255, 0.1);
  color: var(--accent-cyan);
  border-color: rgba(0, 212, 255, 0.2);
}

.status-badge--review {
  background: rgba(245, 158, 11, 0.1);
  color: var(--accent-amber);
  border-color: rgba(245, 158, 11, 0.2);
}

.status-badge--completed {
  background: rgba(15, 158, 117, 0.1);
  color: var(--accent-teal);
  border-color: rgba(15, 158, 117, 0.2);
}

.status-badge--warning {
  background: rgba(245, 158, 11, 0.1);
  color: var(--accent-amber);
  border-color: rgba(245, 158, 11, 0.2);
}

.status-badge--override {
  background: rgba(240, 180, 41, 0.12);
  color: var(--accent-gold);
  border-color: rgba(240, 180, 41, 0.25);
  animation: override-glow 400ms ease-in-out infinite alternate;
}
```

---

### 5.7 Command Input Bar

```html
<div class="command-bar">
  <div class="command-bar__prefix">❯</div>
  <input
    class="command-bar__input"
    type="text"
    placeholder="Type a command or message..."
    autofocus
  />
  <div class="command-bar__actions">
    <button class="command-bar__btn command-bar__btn--send" title="Send">
      ⏎
    </button>
  </div>
  <div class="command-bar__hint">
    Tab for commands · <kbd>↑</kbd><kbd>↓</kbd> for history
  </div>
</div>
```

```css
.command-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 14px;
  border-radius: 8px;
  border: var(--border-thin);
  background: var(--bg-surface);
  transition: border-color 200ms ease;
}

.command-bar:focus-within {
  border-color: var(--accent-cyan);
  box-shadow: 0 0 0 1px rgba(0, 212, 255, 0.08), var(--glow-cyan);
}

.command-bar__prefix {
  font-family: var(--font-mono);
  font-weight: 500;
  font-size: var(--text-base);
  color: var(--accent-cyan);
  opacity: 0.6;
}

.command-bar__input {
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  font-family: var(--font-primary);
  font-weight: 400;
  font-size: var(--text-base);
  color: var(--text-primary);
}

.command-bar__input::placeholder {
  color: var(--text-disabled);
}

.command-bar__actions {
  display: flex;
  gap: 4px;
}

.command-bar__btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border: var(--border-thin);
  border-radius: 4px;
  background: transparent;
  color: var(--text-muted);
  cursor: pointer;
  transition: border-color 150ms ease, color 150ms ease;
  font-family: var(--font-mono);
  font-size: var(--text-sm);
}

.command-bar__btn:hover {
  border-color: var(--border-hover);
  color: var(--text-primary);
}

.command-bar__btn--send {
  color: var(--accent-cyan);
  border-color: var(--accent-cyan);
}

.command-bar__btn--send:hover {
  background: rgba(0, 212, 255, 0.08);
}

.command-bar__hint {
  font-family: var(--font-primary);
  font-size: var(--text-xs);
  color: var(--text-disabled);
  white-space: nowrap;
  display: flex;
  align-items: center;
  gap: 2px;
}

.command-bar__hint kbd {
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  padding: 1px 4px;
  border-radius: 2px;
  background: var(--bg-raised);
  color: var(--text-muted);
  border: 0.5px solid var(--border-default);
}
```

---

### 5.8 File Item (Intelligence Center)

```html
<div class="file-item">
  <div class="file-item__icon">📄</div>
  <div class="file-item__info">
    <div class="file-item__name">Competitor_Analysis_Q1_2026.pdf</div>
    <div class="file-item__meta">
      <span class="file-item__size">2.4 MB</span>
      <span class="file-item__dot">·</span>
      <span class="file-item__date">Apr 28, 2026</span>
      <span class="file-item__dot">·</span>
      <span class="file-item__author">Vega</span>
    </div>
  </div>
  <div class="file-item__actions">
    <button class="file-item__btn" title="Download">⬇</button>
    <button class="file-item__btn" title="Copy path">🔗</button>
  </div>
</div>
```

```css
.file-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  border-radius: 6px;
  border: var(--border-thin);
  background: var(--bg-surface);
  cursor: pointer;
  transition: border-color 150ms ease, background 150ms ease;
}

.file-item:hover {
  border-color: var(--border-hover);
  background: var(--bg-raised);
}

.file-item__icon {
  font-size: 18px;
  flex-shrink: 0;
  width: 28px;
  text-align: center;
}

.file-item__info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.file-item__name {
  font-family: var(--font-primary);
  font-weight: 500;
  font-size: var(--text-base);
  color: var(--text-primary);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.file-item__meta {
  display: flex;
  align-items: center;
  gap: 6px;
  font-family: var(--font-primary);
  font-size: var(--text-xs);
  color: var(--text-muted);
}

.file-item__dot {
  color: var(--text-disabled);
}

.file-item__actions {
  display: flex;
  gap: 4px;
  opacity: 0;
  transition: opacity 150ms ease;
}

.file-item:hover .file-item__actions {
  opacity: 1;
}

.file-item__btn {
  width: 26px;
  height: 26px;
  border: var(--border-thin);
  border-radius: 4px;
  background: transparent;
  color: var(--text-muted);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: border-color 150ms ease, color 150ms ease;
  font-size: 12px;
}

.file-item__btn:hover {
  border-color: var(--border-hover);
  color: var(--text-primary);
}
```

---

### 5.9 Finance Comparison Row

```html
<div class="finance-row">
  <div class="finance-row__agent">
    <span class="finance-row__name">Sara</span>
    <span class="finance-row__role">CEO / Commander</span>
  </div>
  <div class="finance-row__metric">
    <span class="finance-row__cost">$0.47</span>
    <span class="finance-row__cost-label">/hr</span>
  </div>
  <div class="finance-row__metric">
    <span class="finance-row__human">$187.00</span>
    <span class="finance-row__cost-label">/hr</span>
  </div>
  <div class="finance-row__metric">
    <span class="finance-row__savings">398x</span>
  </div>
  <div class="finance-row__efficiency">
    <div class="finance-row__bar">
      <div class="finance-row__bar-fill" style="width: 99.7%;"></div>
    </div>
    <span class="finance-row__pct">99.7%</span>
  </div>
</div>
```

```css
.finance-row {
  display: grid;
  grid-template-columns: 1.8fr 0.8fr 0.8fr 0.6fr 1.2fr;
  gap: 16px;
  align-items: center;
  padding: 10px 14px;
  border-radius: 6px;
  border: var(--border-thin);
  background: transparent;
  transition: background 150ms ease;
}

.finance-row:hover {
  background: var(--bg-surface);
}

.finance-row + .finance-row {
  border-top: none;
  margin-top: -1px; /* overlap borders for seamless rows */
}

.finance-row__agent {
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.finance-row__name {
  font-family: var(--font-primary);
  font-weight: 500;
  font-size: var(--text-base);
  color: var(--text-primary);
}

.finance-row__role {
  font-family: var(--font-primary);
  font-size: var(--text-xs);
  color: var(--text-muted);
}

.finance-row__metric {
  display: flex;
  align-items: baseline;
  gap: 2px;
}

.finance-row__cost {
  font-family: var(--font-mono);
  font-weight: 500;
  font-size: var(--text-base);
  color: var(--accent-cyan);
}

.finance-row__human {
  font-family: var(--font-mono);
  font-weight: 500;
  font-size: var(--text-base);
  color: var(--text-primary);
}

.finance-row__cost-label {
  font-family: var(--font-primary);
  font-size: var(--text-xs);
  color: var(--text-muted);
}

.finance-row__savings {
  font-family: var(--font-mono);
  font-weight: 500;
  font-size: var(--text-lg);
  color: var(--accent-teal);
}

.finance-row__efficiency {
  display: flex;
  align-items: center;
  gap: 8px;
}

.finance-row__bar {
  flex: 1;
  height: 4px;
  border-radius: 2px;
  background: var(--border-default);
  overflow: hidden;
}

.finance-row__bar-fill {
  height: 100%;
  border-radius: 2px;
  background: var(--accent-teal);
  transition: width 600ms ease;
}

.finance-row__pct {
  font-family: var(--font-mono);
  font-size: var(--text-sm);
  color: var(--text-muted);
  min-width: 42px;
  text-align: right;
}
```

---

### 5.10 Morning Briefing Card

```html
<div class="briefing-card" style="--briefing-delay: 0ms;">
  <div class="briefing-card__icon">📊</div>
  <div class="briefing-card__body">
    <div class="briefing-card__title">Top of Mind</div>
    <ul class="briefing-card__list">
      <li class="briefing-card__item">47 new prospects identified overnight</li>
      <li class="briefing-card__item">3 price quote requests pending</li>
      <li class="briefing-card__item">Competitor X launched feature Y</li>
    </ul>
  </div>
</div>
```

```css
.briefing-card {
  display: flex;
  gap: 14px;
  padding: 16px 18px;
  border-radius: 8px;
  border: var(--border-thin);
  background: var(--bg-surface);
  animation: briefing-stagger 80ms ease-out both;
  animation-delay: var(--briefing-delay, 0ms);
  transition: border-color 200ms ease;
}

.briefing-card:hover {
  border-color: var(--border-hover);
}

.briefing-card + .briefing-card {
  margin-top: 8px;
}

.briefing-card--critical {
  border-color: rgba(239, 68, 68, 0.2);
}

.briefing-card__icon {
  font-size: 20px;
  flex-shrink: 0;
  width: 28px;
  text-align: center;
  margin-top: 2px;
}

.briefing-card__body {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.briefing-card__title {
  font-family: var(--font-primary);
  font-weight: 500;
  font-size: var(--text-md);
  color: var(--text-primary);
}

.briefing-card__list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.briefing-card__item {
  font-family: var(--font-primary);
  font-weight: 400;
  font-size: var(--text-sm);
  color: var(--text-secondary);
  padding-left: 12px;
  position: relative;
}

.briefing-card__item::before {
  content: '·';
  position: absolute;
  left: 2px;
  color: var(--accent-cyan);
  font-weight: 500;
}

.briefing-card__item--critical::before {
  color: var(--accent-red);
}

.briefing-card__meta {
  font-family: var(--font-primary);
  font-size: var(--text-xs);
  color: var(--text-muted);
  margin-top: 4px;
}
```

---

### 5.11 Network Graph Node

```html
<div class="network-node network-node--commander">
  <div class="network-node__ring"></div>
  <div class="network-node__dot"></div>
  <div class="network-node__label">Sara</div>
  <div class="network-node__sub-label">CEO</div>
</div>

<div class="network-node network-node--executor">
  <div class="network-node__ring"></div>
  <div class="network-node__dot"></div>
  <div class="network-node__label">Vega</div>
  <div class="network-node__sub-label">Research</div>
</div>
```

```css
.network-node {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  cursor: pointer;
  padding: 8px;
}

.network-node__dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--accent-cyan);
  animation: network-breathing 3s ease-in-out infinite;
}

.network-node--commander .network-node__dot {
  width: 14px;
  height: 14px;
  background: var(--accent-purple);
  box-shadow: 0 0 8px rgba(124, 58, 237, 0.3);
}

.network-node--executor .network-node__dot {
  width: 10px;
  height: 10px;
  background: var(--accent-cyan);
  box-shadow: 0 0 6px rgba(0, 212, 255, 0.2);
}

.network-node--active .network-node__dot {
  animation: network-breathing 3s ease-in-out infinite;
}

.network-node--inactive .network-node__dot {
  background: var(--text-disabled);
  box-shadow: none;
  animation: none;
}

.network-node__ring {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 1px solid rgba(0, 212, 255, 0.1);
  pointer-events: none;
}

.network-node--commander .network-node__ring {
  width: 34px;
  height: 34px;
  border-color: rgba(124, 58, 237, 0.15);
}

.network-node__label {
  font-family: var(--font-primary);
  font-weight: 500;
  font-size: var(--text-xs);
  color: var(--text-primary);
}

.network-node__sub-label {
  font-family: var(--font-primary);
  font-size: var(--text-xs);
  color: var(--text-muted);
}

/* Connector line — drawn via SVG or pseudo-element */
.network-node__connector {
  position: absolute;
  height: 1px;
  background: var(--border-default);
  animation: connection-dot 2s linear infinite;
}
```

---

### 5.12 Override Mode Indicator

```html
<div class="override-indicator">
  <div class="override-indicator__icon">✦</div>
  <div class="override-indicator__text">
    <span class="override-indicator__label">Override Mode Active</span>
    <span class="override-indicator__desc">You are speaking directly as Jibon</span>
  </div>
  <button class="override-indicator__exit">Exit</button>
</div>
```

```css
.override-indicator {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 14px;
  border-radius: 6px;
  border: 1px solid var(--accent-gold);
  background: rgba(240, 180, 41, 0.06);
  animation: override-glow 400ms ease-in-out infinite alternate;
}

.override-indicator__icon {
  font-size: 18px;
  color: var(--accent-gold);
  animation: override-glow 400ms ease-in-out infinite alternate;
}

.override-indicator__text {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 1px;
}

.override-indicator__label {
  font-family: var(--font-primary);
  font-weight: 500;
  font-size: var(--text-sm);
  color: var(--accent-gold);
  text-transform: uppercase;
  letter-spacing: var(--tracking-wide);
}

.override-indicator__desc {
  font-family: var(--font-primary);
  font-size: var(--text-xs);
  color: var(--text-muted);
}

.override-indicator__exit {
  font-family: var(--font-primary);
  font-weight: 500;
  font-size: var(--text-xs);
  color: var(--text-muted);
  background: transparent;
  border: var(--border-thin);
  border-radius: 4px;
  padding: 4px 10px;
  cursor: pointer;
  transition: border-color 150ms ease, color 150ms ease;
}

.override-indicator__exit:hover {
  border-color: var(--accent-red);
  color: var(--accent-red);
}
```

---

## 6. Animation System (8 Animations)

### 6.1 Agent Network Breathing Glow

**Duration:** 3s | **Easing:** ease-in-out | **Loop:** infinite

Applied to the active network node dot. Creates a slow, subtle pulse — like the system is alive.

```css
@keyframes network-breathing {
  0%, 100% {
    opacity: 1;
    transform: scale(1);
    box-shadow: 0 0 6px rgba(0, 212, 255, 0.2);
  }
  50% {
    opacity: 0.7;
    transform: scale(0.85);
    box-shadow: 0 0 2px rgba(0, 212, 255, 0.05);
  }
}
```

### 6.2 Active Connection Moving Dot

**Duration:** 2s | **Easing:** linear | **Loop:** infinite

A small bright dot that travels along connector lines between network nodes, showing data flow.

```css
@keyframes connection-dot {
  0% {
    left: 0;
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  90% {
    opacity: 1;
  }
  100% {
    left: 100%;
    opacity: 0;
  }
}

/* Dot on the connector line */
.connection-dot {
  position: absolute;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--accent-cyan);
  box-shadow: 0 0 4px rgba(0, 212, 255, 0.6);
  animation: connection-dot 2s linear infinite;
}
```

### 6.3 New Message Slide-In

**Duration:** 180ms | **Easing:** cubic-bezier(0.16, 1, 0.3, 1) | **Loop:** none (once)

When a new message appears in the conversation feed. Slides in from below with slight overshoot.

```css
@keyframes msg-slide-in {
  0% {
    opacity: 0;
    transform: translateY(8px) scale(0.97);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
```

### 6.4 Metric Count-Up

**Duration:** 600ms | **Easing:** ease-out | **Loop:** none (once)

When a hero metric loads or updates, the number animates from 0 to its final value. Accompanied by JS `requestAnimationFrame` counter animation.

```css
@keyframes metric-count-up {
  0% {
    opacity: 0.3;
    transform: translateY(4px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}
```

### 6.5 Status Color Crossfade

**Duration:** 300ms | **Easing:** ease | **Loop:** none (state change)

When an agent or task transitions between states (e.g., standby → active), the status badge and card border smoothly crossfade.

```css
@keyframes status-crossfade {
  0% {
    opacity: 0.5;
    filter: saturate(0.5);
  }
  100% {
    opacity: 1;
    filter: saturate(1);
  }
}

/* Applied via state class change with transition property */
.status-badge {
  /* ... existing styles ... */
  transition: background 300ms ease, color 300ms ease, border-color 300ms ease;
}
```

(Transitions handle this — no separate @keyframes needed, but the crossfade timing is defined here for design consistency.)

### 6.6 Page Transitions

**Duration:** 200ms | **Easing:** cubic-bezier(0.4, 0, 0.2, 1) | **Loop:** none

When navigating between sections. The main content area fades and slightly shifts.

```css
@keyframes page-enter {
  0% {
    opacity: 0;
    transform: translateY(6px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes page-exit {
  0% {
    opacity: 1;
    transform: translateY(0);
  }
  100% {
    opacity: 0;
    transform: translateY(-6px);
  }
}

.page-transition--enter {
  animation: page-enter 200ms cubic-bezier(0.4, 0, 0.2, 1) both;
}

.page-transition--exit {
  animation: page-exit 200ms cubic-bezier(0.4, 0, 0.2, 1) both;
}
```

### 6.7 Blocked Agent Red Pulse

**Duration:** 1.5s | **Easing:** ease-in-out | **Loop:** infinite

A pulsing red glow on blocked agent cards and blocked task cards. Gets attention without being alarmist.

```css
@keyframes pulse-blocked {
  0%, 100% {
    box-shadow: 0 0 0 rgba(239, 68, 68, 0);
    border-color: var(--accent-red);
  }
  50% {
    box-shadow: 0 0 8px rgba(239, 68, 68, 0.15),
                inset 0 0 4px rgba(239, 68, 68, 0.03);
    border-color: rgba(239, 68, 68, 0.6);
  }
}
```

### 6.8 Override Gold Glow

**Duration:** 400ms | **Easing:** ease-in-out | **Loop:** infinite alternate

A warm gold shimmer on the override indicator and override status badge. Subtle but noticeable.

```css
@keyframes override-glow {
  0% {
    box-shadow: 0 0 4px rgba(240, 180, 41, 0.1),
                inset 0 0 2px rgba(240, 180, 41, 0.02);
    border-color: rgba(240, 180, 41, 0.4);
  }
  100% {
    box-shadow: 0 0 12px rgba(240, 180, 41, 0.2),
                inset 0 0 4px rgba(240, 180, 41, 0.04);
    border-color: rgba(240, 180, 41, 0.7);
  }
}
```

### 6.9 Morning Briefing Staggered Reveal

**Duration:** 80ms per card | **Easing:** ease-out | **Loop:** none (once)

Each briefing card enters with a slight delay after the one before it. The delay is controlled via a CSS custom property `--briefing-delay`.

```css
@keyframes briefing-stagger {
  0% {
    opacity: 0;
    transform: translateX(-6px);
  }
  100% {
    opacity: 1;
    transform: translateX(0);
  }
}
```

**Usage in HTML:**

```html
<div class="briefing-card" style="--briefing-delay: 0ms;">...</div>
<div class="briefing-card" style="--briefing-delay: 80ms;">...</div>
<div class="briefing-card" style="--briefing-delay: 160ms;">...</div>
<div class="briefing-card" style="--briefing-delay: 240ms;">...</div>
```

### Animation Index

| # | Name | Duration | Easing | Loop | Used On |
|---|------|----------|--------|------|---------|
| 1 | `network-breathing` | 3s | ease-in-out | ✓ | Network graph nodes |
| 2 | `connection-dot` | 2s | linear | ✓ | Connector lines |
| 3 | `msg-slide-in` | 180ms | cubic-bezier(0.16,1,0.3,1) | — | Message bubbles |
| 4 | `metric-count-up` | 600ms | ease-out | — | Hero metrics |
| 5 | `status-crossfade` | 300ms | ease | — | Status badges |
| 6 | `page-enter` / `page-exit` | 200ms | cubic-bezier(0.4,0,0.2,1) | — | View transitions |
| 7 | `pulse-blocked` | 1.5s | ease-in-out | ✓ | Blocked cards |
| 8 | `override-glow` | 400ms | ease-in-out | ✓ alternate | Override indicator |
| 9 | `briefing-stagger` | 80ms | ease-out | — | Briefing cards |

---

## 7. Prospect Room — HTML Proof of Concept

This is a fully designed, working HTML proof of concept for the **Prospect Room** — the most important screen in the Control Room. It demonstrates every component, animation, and layout principle in a single, self-contained file.

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Nodi AI — Prospect Room</title>
  <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
  <style>
    /* ==========================================
       CONTROL ROOM v2 — PROSPECT ROOM POC
       Nodi AI — SpaceX meets Bloomberg Terminal
       ========================================== */

    /* ----- 1. RESET & BASE ----- */
    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    :root {
      --bg-base: #070b14;
      --bg-surface: #0d1526;
      --bg-raised: #111d35;
      --border-default: #1e2d4a;
      --border-hover: #2a3f63;
      --text-primary: #e2e8f0;
      --text-secondary: #94a3b8;
      --text-muted: #475569;
      --text-disabled: #334155;
      --accent-cyan: #00d4ff;
      --accent-teal: #0f9e75;
      --accent-purple: #7c3aed;
      --accent-amber: #f59e0b;
      --accent-red: #ef4444;
      --accent-gold: #f0b429;
      --accent-blue: #3b82f6;
      --border-thin: 0.5px solid var(--border-default);
      --border-standard: 1px solid var(--border-default);
      --font-primary: 'Space Grotesk', system-ui, sans-serif;
      --font-mono: 'JetBrains Mono', 'Source Code Pro', monospace;
      --glow-cyan: inset 0 1px 0 rgba(0, 212, 255, 0.08);
      --glow-hero: inset 0 1px 0 rgba(0, 212, 255, 0.04);
    }

    html, body {
      height: 100%;
      background: var(--bg-base);
      color: var(--text-primary);
      font-family: var(--font-primary);
      font-size: 13px;
      line-height: 1.5;
      -webkit-font-smoothing: antialiased;
      overflow: hidden;
    }

    /* ----- SCROLLBAR ----- */
    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: var(--border-default); border-radius: 2px; }
    ::-webkit-scrollbar-thumb:hover { background: var(--border-hover); }

    /* ----- KEYFRAMES ----- */
    @keyframes msg-slide-in {
      0% { opacity: 0; transform: translateY(8px) scale(0.97); }
      100% { opacity: 1; transform: translateY(0) scale(1); }
    }

    @keyframes pulse-blocked {
      0%, 100% { box-shadow: 0 0 0 rgba(239, 68, 68, 0); border-color: var(--accent-red); }
      50% { box-shadow: 0 0 8px rgba(239, 68, 68, 0.15), inset 0 0 4px rgba(239, 68, 68, 0.03); border-color: rgba(239, 68, 68, 0.6); }
    }

    @keyframes override-glow {
      0% { box-shadow: 0 0 4px rgba(240, 180, 41, 0.1), inset 0 0 2px rgba(240, 180, 41, 0.02); border-color: rgba(240, 180, 41, 0.4); }
      100% { box-shadow: 0 0 12px rgba(240, 180, 41, 0.2), inset 0 0 4px rgba(240, 180, 41, 0.04); border-color: rgba(240, 180, 41, 0.7); }
    }

    @keyframes status-crossfade {
      0% { opacity: 0.5; filter: saturate(0.5); }
      100% { opacity: 1; filter: saturate(1); }
    }

    /* ----- 2. SHELL LAYOUT ----- */
    .control-room {
      display: grid;
      grid-template-areas:
        "topbar  topbar  topright"
        "sidebar main    slidepanel";
      grid-template-columns: 200px 1fr 360px;
      grid-template-rows: 52px 1fr;
      height: 100vh;
      width: 100vw;
    }

    /* ----- 3. TOP BAR (52px) ----- */
    .top-bar {
      grid-area: topbar;
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 52px;
      padding: 0 20px;
      border-bottom: var(--border-thin);
      background: var(--bg-base);
      z-index: 100;
    }

    .top-bar__left {
      display: flex;
      align-items: center;
      gap: 20px;
    }

    .top-bar__logo {
      display: flex;
      align-items: center;
      gap: 8px;
      font-family: var(--font-primary);
      font-weight: 500;
      font-size: 15px;
      color: var(--text-primary);
      letter-spacing: -0.02em;
    }

    .top-bar__logo-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: var(--accent-cyan);
      box-shadow: 0 0 6px rgba(0, 212, 255, 0.4);
    }

    .top-bar__nav {
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .top-bar__nav-item {
      padding: 6px 12px;
      border-radius: 4px;
      font-family: var(--font-primary);
      font-weight: 400;
      font-size: 12px;
      color: var(--text-muted);
      cursor: pointer;
      transition: color 150ms, background 150ms;
      border: none;
      background: transparent;
    }

    .top-bar__nav-item:hover {
      color: var(--text-primary);
      background: var(--bg-surface);
    }

    .top-bar__nav-item--active {
      color: var(--accent-cyan);
      font-weight: 500;
    }

    .top-bar__right {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .top-bar__status-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--accent-teal);
      box-shadow: 0 0 4px rgba(15, 158, 117, 0.4);
    }

    .top-bar__status-label {
      font-family: var(--font-primary);
      font-size: 11px;
      color: var(--text-muted);
    }

    .top-bar__time {
      font-family: var(--font-mono);
      font-size: 12px;
      color: var(--text-muted);
    }

    /* ----- 4. SIDEBAR (200px) ----- */
    .sidebar {
      grid-area: sidebar;
      overflow-y: auto;
      border-right: var(--border-thin);
      background: var(--bg-base);
      padding: 12px 0;
      z-index: 50;
    }

    .sidebar-nav {
      display: flex;
      flex-direction: column;
      gap: 2px;
      padding: 0 8px;
    }

    .sidebar-nav__section-label {
      font-family: var(--font-primary);
      font-weight: 500;
      font-size: 10px;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: var(--text-muted);
      padding: 16px 12px 6px;
    }

    .sidebar-nav__item {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 12px;
      border-radius: 6px;
      font-family: var(--font-primary);
      font-weight: 400;
      font-size: 12px;
      color: var(--text-secondary);
      cursor: pointer;
      transition: background 150ms, color 150ms;
      border: none;
      background: transparent;
      width: 100%;
      text-align: left;
    }

    .sidebar-nav__item:hover {
      background: var(--bg-surface);
      color: var(--text-primary);
    }

    .sidebar-nav__item--active {
      background: var(--bg-surface);
      color: var(--accent-cyan);
      font-weight: 500;
      box-shadow: inset 0 1px 0 rgba(0, 212, 255, 0.08);
    }

    .sidebar-nav__icon {
      width: 16px;
      height: 16px;
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 13px;
      opacity: 0.7;
    }

    .sidebar-nav__item--active .sidebar-nav__icon {
      opacity: 1;
    }

    .sidebar-nav__badge {
      margin-left: auto;
      background: var(--accent-cyan);
      color: var(--bg-base);
      font-size: 10px;
      font-weight: 500;
      padding: 1px 6px;
      border-radius: 4px;
      line-height: 1.4;
    }

    .sidebar-nav__item--blocked .sidebar-nav__badge {
      background: var(--accent-red);
    }

    /* ----- 5. MAIN VIEWPORT ----- */
    .main-viewport {
      grid-area: main;
      overflow-y: auto;
      overflow-x: hidden;
      padding: 20px;
      background: var(--bg-base);
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    /* ----- 6. SLIDE PANEL (360px) ----- */
    .slide-panel {
      grid-area: slidepanel;
      overflow-y: auto;
      border-left: var(--border-thin);
      background: var(--bg-surface);
      padding: 20px;
      z-index: 50;
    }

    /* ----- SECTION HEADER ----- */
    .section-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 4px;
    }

    .section-header__left {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .section-label {
      font-family: var(--font-primary);
      font-weight: 500;
      font-size: 12px;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: var(--text-muted);
    }

    .section-header__title {
      font-family: var(--font-primary);
      font-weight: 500;
      font-size: 22px;
      color: var(--text-primary);
    }

    .section-header__count {
      font-family: var(--font-mono);
      font-size: 12px;
      color: var(--text-secondary);
      background: var(--bg-surface);
      padding: 2px 8px;
      border-radius: 4px;
      border: var(--border-thin);
    }

    .section-header__controls {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .section-header__btn {
      font-family: var(--font-primary);
      font-weight: 500;
      font-size: 12px;
      color: var(--text-secondary);
      padding: 6px 12px;
      border-radius: 4px;
      border: var(--border-thin);
      background: transparent;
      cursor: pointer;
      transition: border-color 150ms, color 150ms;
    }

    .section-header__btn:hover {
      border-color: var(--border-hover);
      color: var(--text-primary);
    }

    .section-header__btn--primary {
      color: var(--accent-cyan);
      border-color: var(--accent-cyan);
    }

    .section-header__btn--primary:hover {
      background: rgba(0, 212, 255, 0.08);
    }

    .override-active .section-header__btn--primary {
      color: var(--accent-gold);
      border-color: var(--accent-gold);
    }

    /* ----- PROSPECT PANEL LAYOUT ----- */
    .prospect-room {
      display: grid;
      grid-template-columns: 280px 1fr;
      gap: 16px;
      flex: 1;
      min-height: 0;
    }

    /* ----- 7. PROSPECT LIST (left) ----- */
    .prospect-list {
      display: flex;
      flex-direction: column;
      gap: 6px;
      overflow-y: auto;
      padding-right: 4px;
    }

    .prospect-list__header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 8px 4px;
    }

    .prospect-list__label {
      font-family: var(--font-primary);
      font-weight: 500;
      font-size: 10px;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: var(--text-muted);
    }

    .prospect-list__filter {
      font-family: var(--font-primary);
      font-size: 11px;
      color: var(--accent-cyan);
      cursor: pointer;
      background: none;
      border: none;
    }

    /* Prospect Item */
    .prospect-item {
      display: flex;
      gap: 10px;
      padding: 10px 12px;
      border-radius: 8px;
      border: var(--border-thin);
      background: var(--bg-surface);
      cursor: pointer;
      transition: border-color 200ms, background 200ms;
    }

    .prospect-item:hover {
      border-color: var(--border-hover);
      background: var(--bg-raised);
    }

    .prospect-item--selected {
      border-color: var(--accent-cyan);
      box-shadow: inset 0 1px 0 rgba(0, 212, 255, 0.08);
    }

    .prospect-item__avatar {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: var(--accent-blue);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .prospect-item__initial {
      font-family: var(--font-primary);
      font-weight: 500;
      font-size: 12px;
      color: var(--bg-base);
    }

    .prospect-item__body {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 3px;
    }

    .prospect-item__header {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .prospect-item__name {
      font-family: var(--font-primary);
      font-weight: 500;
      font-size: 13px;
      color: var(--text-primary);
    }

    .prospect-item__company {
      font-family: var(--font-primary);
      font-size: 11px;
      color: var(--text-muted);
    }

    .prospect-item__time {
      margin-left: auto;
      font-family: var(--font-mono);
      font-size: 10px;
      color: var(--text-muted);
    }

    .prospect-item__preview {
      font-family: var(--font-primary);
      font-weight: 400;
      font-size: 12px;
      color: var(--text-secondary);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .prospect-item__meta {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 2px;
    }

    /* ----- 8. CONVERSATION VIEW (right) ----- */
    .conversation-view {
      display: flex;
      flex-direction: column;
      gap: 0;
      background: var(--bg-base);
      border-radius: 8px;
      border: var(--border-thin);
      overflow: hidden;
    }

    .conversation-view__header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 16px;
      border-bottom: var(--border-thin);
      background: var(--bg-surface);
    }

    .conversation-view__info {
      display: flex;
      align-items: center;
      gap: 10px;
    }

    .conversation-view__name {
      font-family: var(--font-primary);
      font-weight: 500;
      font-size: 14px;
      color: var(--text-primary);
    }

    .conversation-view__company {
      font-family: var(--font-primary);
      font-size: 12px;
      color: var(--text-muted);
    }

    .conversation-view__actions {
      display: flex;
      gap: 6px;
    }

    .conversation-view__body {
      flex: 1;
      overflow-y: auto;
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }

    /* ----- 9. MESSAGE BUBBLES ----- */
    .msg-bubble {
      display: flex;
      gap: 10px;
      max-width: 80%;
      animation: msg-slide-in 180ms cubic-bezier(0.16, 1, 0.3, 1);
    }

    .msg-bubble--agent {
      align-self: flex-start;
    }

    .msg-bubble--prospect {
      align-self: flex-start;
    }

    .msg-bubble--jibon {
      align-self: flex-end;
      flex-direction: row-reverse;
    }

    .msg-bubble__avatar {
      width: 26px;
      height: 26px;
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: var(--font-primary);
      font-weight: 500;
      font-size: 11px;
      flex-shrink: 0;
    }

    .msg-bubble__avatar--agent {
      background: var(--accent-cyan);
      color: var(--bg-base);
    }

    .msg-bubble__avatar--prospect {
      background: var(--accent-blue);
      color: var(--bg-base);
    }

    .msg-bubble__content {
      display: flex;
      flex-direction: column;
      gap: 3px;
      padding: 10px 12px;
      border-radius: 8px;
      background: var(--bg-surface);
      border: var(--border-thin);
    }

    .msg-bubble__content--override {
      border-color: var(--accent-gold);
      box-shadow: 0 0 0 1px rgba(240, 180, 41, 0.1);
      background: rgba(240, 180, 41, 0.03);
    }

    .msg-bubble__header {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .msg-bubble__sender {
      font-family: var(--font-primary);
      font-weight: 500;
      font-size: 11px;
      color: var(--text-primary);
    }

    .msg-bubble__sender--jibon {
      color: var(--accent-gold);
    }

    .msg-bubble__time {
      font-family: var(--font-mono);
      font-size: 10px;
      color: var(--text-muted);
    }

    .msg-bubble__override-badge {
      margin-left: auto;
      font-family: var(--font-primary);
      font-size: 10px;
      font-weight: 500;
      color: var(--accent-gold);
      letter-spacing: 0.05em;
      text-transform: uppercase;
    }

    .msg-bubble__text {
      font-family: var(--font-primary);
      font-weight: 400;
      font-size: 13px;
      line-height: 1.6;
      color: var(--text-secondary);
    }

    .msg-bubble__text--jibon {
      color: var(--text-primary);
    }

    .msg-bubble__footer {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 2px;
    }

    .msg-bubble__action {
      font-family: var(--font-primary);
      font-size: 10px;
      color: var(--accent-teal);
    }

    .msg-bubble__override-btn {
      font-family: var(--font-primary);
      font-weight: 500;
      font-size: 10px;
      color: var(--accent-gold);
      background: none;
      border: 1px solid var(--accent-gold);
      border-radius: 4px;
      padding: 2px 8px;
      cursor: pointer;
      transition: background 150ms;
    }

    .msg-bubble__override-btn:hover {
      background: rgba(240, 180, 41, 0.1);
    }

    /* ----- 10. COMMAND BAR ----- */
    .conversation-view__input {
      padding: 12px 16px;
      border-top: var(--border-thin);
      background: var(--bg-surface);
    }

    .command-bar {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 14px;
      border-radius: 8px;
      border: var(--border-thin);
      background: var(--bg-base);
      transition: border-color 200ms;
    }

    .command-bar:focus-within {
      border-color: var(--accent-cyan);
      box-shadow: 0 0 0 1px rgba(0, 212, 255, 0.08), inset 0 1px 0 rgba(0, 212, 255, 0.08);
    }

    .command-bar--override {
      border-color: var(--accent-gold) !important;
      box-shadow: 0 0 0 1px rgba(240, 180, 41, 0.1) !important;
    }

    .command-bar__prefix {
      font-family: var(--font-mono);
      font-weight: 500;
      font-size: 13px;
      color: var(--accent-cyan);
      opacity: 0.6;
    }

    .command-bar--override .command-bar__prefix {
      color: var(--accent-gold);
    }

    .command-bar__input {
      flex: 1;
      background: transparent;
      border: none;
      outline: none;
      font-family: var(--font-primary);
      font-weight: 400;
      font-size: 13px;
      color: var(--text-primary);
    }

    .command-bar__input::placeholder {
      color: var(--text-disabled);
    }

    .command-bar__btn {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 26px;
      height: 26px;
      border: var(--border-thin);
      border-radius: 4px;
      background: transparent;
      color: var(--text-muted);
      cursor: pointer;
      transition: border-color 150ms, color 150ms;
      font-family: var(--font-mono);
      font-size: 12px;
    }

    .command-bar__btn:hover {
      border-color: var(--border-hover);
      color: var(--text-primary);
    }

    .command-bar__btn--send {
      color: var(--accent-cyan);
      border-color: var(--accent-cyan);
    }

    .command-bar__btn--send:hover {
      background: rgba(0, 212, 255, 0.08);
    }

    .command-bar--override .command-bar__btn--send {
      color: var(--accent-gold);
      border-color: var(--accent-gold);
    }

    .command-bar__hint {
      font-family: var(--font-primary);
      font-size: 10px;
      color: var(--text-disabled);
      white-space: nowrap;
      display: flex;
      align-items: center;
      gap: 2px;
    }

    .command-bar__hint kbd {
      font-family: var(--font-mono);
      font-size: 10px;
      padding: 1px 4px;
      border-radius: 2px;
      background: var(--bg-raised);
      color: var(--text-muted);
      border: 0.5px solid var(--border-default);
    }

    /* ----- 11. STATUS BADGE ----- */
    .status-badge {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 2px 8px;
      border-radius: 4px;
      font-family: var(--font-primary);
      font-weight: 500;
      font-size: 10px;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      border: 0.5px solid transparent;
      transition: background 300ms, color 300ms, border-color 300ms;
    }

    .status-badge--active {
      background: rgba(15, 158, 117, 0.1);
      color: var(--accent-teal);
      border-color: rgba(15, 158, 117, 0.2);
    }

    .status-badge--warning {
      background: rgba(245, 158, 11, 0.1);
      color: var(--accent-amber);
      border-color: rgba(245, 158, 11, 0.2);
    }

    .status-badge--override {
      background: rgba(240, 180, 41, 0.12);
      color: var(--accent-gold);
      border-color: rgba(240, 180, 41, 0.25);
      animation: override-glow 400ms ease-in-out infinite alternate;
    }

    /* ----- 12. OVERRIDE INDICATOR ----- */
    .override-indicator {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 14px;
      border-radius: 6px;
      border: 1px solid var(--accent-gold);
      background: rgba(240, 180, 41, 0.06);
      animation: override-glow 400ms ease-in-out infinite alternate;
    }

    .override-indicator__icon {
      font-size: 16px;
      color: var(--accent-gold);
    }

    .override-indicator__label {
      font-family: var(--font-primary);
      font-weight: 500;
      font-size: 12px;
      color: var(--accent-gold);
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .override-indicator__desc {
      font-family: var(--font-primary);
      font-size: 11px;
      color: var(--text-muted);
    }

    .override-indicator__exit {
      margin-left: auto;
      font-family: var(--font-primary);
      font-weight: 500;
      font-size: 11px;
      color: var(--text-muted);
      background: transparent;
      border: var(--border-thin);
      border-radius: 4px;
      padding: 4px 10px;
      cursor: pointer;
      transition: border-color 150ms, color 150ms;
    }

    .override-indicator__exit:hover {
      border-color: var(--accent-red);
      color: var(--accent-red);
    }

    /* ----- 13. SLIDE PANEL CONTENT ----- */
    .slide-panel__section {
      margin-bottom: 20px;
    }

    .slide-panel__label {
      font-family: var(--font-primary);
      font-weight: 500;
      font-size: 10px;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: var(--text-muted);
      margin-bottom: 8px;
    }

    .slide-panel__metric {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      padding: 6px 0;
    }

    .slide-panel__metric-label {
      font-family: var(--font-primary);
      font-size: 12px;
      color: var(--text-secondary);
    }

    .slide-panel__metric-value {
      font-family: var(--font-mono);
      font-weight: 500;
      font-size: 13px;
      color: var(--text-primary);
    }

    .metric-hero--panel {
      padding: 14px 16px;
      border-radius: 8px;
      border: var(--border-thin);
      background: var(--bg-base);
    }

    .metric-hero--panel .metric-hero__label {
      font-size: 11px;
      color: var(--text-muted);
      margin-bottom: 2px;
    }

    .metric-hero--panel .metric-hero__value {
      font-family: var(--font-mono);
      font-weight: 500;
      font-size: 22px;
      color: var(--text-primary);
      letter-spacing: -0.02em;
    }

    .metric-hero--panel .metric-hero__change {
      font-size: 11px;
      color: var(--accent-teal);
      margin-top: 2px;
    }

    .slide-panel__divider {
      height: var(--border-thin);
      background: var(--border-default);
      margin: 16px 0;
    }

    .slide-panel__agent-item {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 0;
    }

    .slide-panel__agent-dot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--accent-teal);
    }

    .slide-panel__agent-name {
      font-family: var(--font-primary);
      font-weight: 500;
      font-size: 12px;
      color: var(--text-primary);
      flex: 1;
    }

    .slide-panel__agent-status {
      font-family: var(--font-primary);
      font-size: 11px;
      color: var(--text-muted);
    }

    /* ----- 14. ACTIVE COMMAND HINTS ----- */
    .command-hints {
      display: flex;
      gap: 6px;
      padding: 0 2px;
      margin-top: 6px;
    }

    .command-hint {
      font-family: var(--font-mono);
      font-size: 10px;
      color: var(--text-muted);
      padding: 2px 6px;
      border-radius: 3px;
      background: var(--bg-surface);
      border: 0.5px solid var(--border-default);
    }

    .command-hint__key {
      color: var(--accent-cyan);
    }

    /* ----- OVERRIDE MODE TOGGLE ----- */
    .override-active .command-bar__prefix {
      color: var(--accent-gold);
    }

    .override-active .top-bar__logo-dot {
      background: var(--accent-gold);
      box-shadow: 0 0 6px rgba(240, 180, 41, 0.4);
    }

    .override-active .prospect-item--selected {
      border-color: var(--accent-gold);
    }
  </style>
</head>
<body>

<div class="control-room">

  <!-- ====== TOP BAR (52px) ====== -->
  <header class="top-bar">
    <div class="top-bar__left">
      <div class="top-bar__logo">
        <div class="top-bar__logo-dot"></div>
        NODI CONTROL
      </div>
      <nav class="top-bar__nav">
        <button class="top-bar__nav-item top-bar__nav-item--active">Prospect Room</button>
        <button class="top-bar__nav-item">Mission Control</button>
        <button class="top-bar__nav-item">Agent Floor</button>
        <button class="top-bar__nav-item">Comms Hub</button>
      </nav>
    </div>
    <div class="top-bar__right">
      <div class="top-bar__status-dot"></div>
      <span class="top-bar__status-label">All Systems Nominal</span>
      <span class="top-bar__time">12:42:17 UTC</span>
    </div>
  </header>

  <!-- ====== SIDEBAR (200px) ====== -->
  <aside class="sidebar">
    <nav class="sidebar-nav">
      <div class="sidebar-nav__section-label">Overview</div>
      <button class="sidebar-nav__item">
        <span class="sidebar-nav__icon">◈</span>
        Mission Control
      </button>
      <button class="sidebar-nav__item sidebar-nav__item--active">
        <span class="sidebar-nav__icon">◎</span>
        Prospect Room
        <span class="sidebar-nav__badge">12</span>
      </button>
      <button class="sidebar-nav__item">
        <span class="sidebar-nav__icon">▣</span>
        Agent Floor
        <span class="sidebar-nav__badge">33</span>
      </button>
      <button class="sidebar-nav__item sidebar-nav__item--blocked">
        <span class="sidebar-nav__icon">⚙</span>
        Comms Hub
        <span class="sidebar-nav__badge">1</span>
      </button>

      <div class="sidebar-nav__section-label">Operations</div>
      <button class="sidebar-nav__item">
        <span class="sidebar-nav__icon">☰</span>
        Operations Board
      </button>
      <button class="sidebar-nav__item">
        <span class="sidebar-nav__icon">◉</span>
        Intelligence Center
      </button>
      <button class="sidebar-nav__item">
        <span class="sidebar-nav__icon">$</span>
        Finance Desk
      </button>

      <div class="sidebar-nav__section-label">Daily</div>
      <button class="sidebar-nav__item">
        <span class="sidebar-nav__icon">◆</span>
        Morning Briefing
      </button>
    </nav>
  </aside>

  <!-- ====== MAIN VIEWPORT ====== -->
  <main class="main-viewport">

    <!-- Section Header -->
    <div class="section-header">
      <div class="section-header__left">
        <div>
          <div class="section-label">Real-Time Conversations</div>
          <h1 class="section-header__title">Prospect Room</h1>
        </div>
        <span class="section-header__count">12 active</span>
      </div>
      <div class="section-header__controls">
        <button class="section-header__btn" onclick="toggleOverride()">✦ Override Mode</button>
        <button class="section-header__btn section-header__btn--primary">Auto-Pilot</button>
      </div>
    </div>

    <!-- Prospect Room Split Layout -->
    <div class="prospect-room">

      <!-- LEFT: Prospect List -->
      <div class="prospect-list">
        <div class="prospect-list__header">
          <span class="prospect-list__label">Active Conversations</span>
          <button class="prospect-list__filter">Filter ▾</button>
        </div>

        <!-- Prospect Item — Selected (Michael Chen) -->
        <div class="prospect-item prospect-item--selected">
          <div class="prospect-item__avatar">
            <span class="prospect-item__initial">MC</span>
          </div>
          <div class="prospect-item__body">
            <div class="prospect-item__header">
              <span class="prospect-item__name">Michael Chen</span>
              <span class="prospect-item__company">TechFlow</span>
              <span class="prospect-item__time">2m</span>
            </div>
            <div class="prospect-item__preview">
              "We're looking for an AI sales agent that can handle..."
            </div>
            <div class="prospect-item__meta">
              <span class="status-badge status-badge--active">Live</span>
              <span style="font-size:10px;color:var(--text-muted)">Sara</span>
              <span style="font-size:10px;color:var(--text-muted)">12 msgs</span>
            </div>
          </div>
        </div>

        <!-- Prospect Item — Sarah Johnson -->
        <div class="prospect-item">
          <div class="prospect-item__avatar">
            <span class="prospect-item__initial">SJ</span>
          </div>
          <div class="prospect-item__body">
            <div class="prospect-item__header">
              <span class="prospect-item__name">Sarah Johnson</span>
              <span class="prospect-item__company">ScaleUp SaaS</span>
              <span class="prospect-item__time">8m</span>
            </div>
            <div class="prospect-item__preview">
              "Can you integrate with Salesforce and HubSpot?"
            </div>
            <div class="prospect-item__meta">
              <span class="status-badge status-badge--active">Live</span>
              <span style="font-size:10px;color:var(--text-muted)">Nova</span>
              <span style="font-size:10px;color:var(--text-muted)">8 msgs</span>
            </div>
          </div>
        </div>

        <!-- Prospect Item — David Park -->
        <div class="prospect-item">
          <div class="prospect-item__avatar">
            <span class="prospect-item__initial">DP</span>
          </div>
          <div class="prospect-item__body">
            <div class="prospect-item__header">
              <span class="prospect-item__name">David Park</span>
              <span class="prospect-item__company">OmniCorp</span>
              <span class="prospect-item__time">14m</span>
            </div>
            <div class="prospect-item__preview">
              "What's the pricing structure for 50+ seats?"
            </div>
            <div class="prospect-item__meta">
              <span class="status-badge status-badge--active">Live</span>
              <span style="font-size:10px;color:var(--text-muted)">Vega</span>
              <span style="font-size:10px;color:var(--text-muted)">5 msgs</span>
            </div>
          </div>
        </div>

        <!-- Prospect Item — Lisa Torres (Blocked) -->
        <div class="prospect-item">
          <div class="prospect-item__avatar">
            <span class="prospect-item__initial">LT</span>
          </div>
          <div class="prospect-item__body">
            <div class="prospect-item__header">
              <span class="prospect-item__name">Lisa Torres</span>
              <span class="prospect-item__company">Innovate.io</span>
              <span class="prospect-item__time">31m</span>
            </div>
            <div class="prospect-item__preview">
              "I need someone to actually speak with, not a bot."
            </div>
            <div class="prospect-item__meta">
              <span class="status-badge status-badge--warning">Pending</span>
              <span style="font-size:10px;color:var(--text-muted)">Needs review</span>
            </div>
          </div>
        </div>

        <!-- Prospect Item — James Wilson -->
        <div class="prospect-item">
          <div class="prospect-item__avatar">
            <span class="prospect-item__initial">JW</span>
          </div>
          <div class="prospect-item__body">
            <div class="prospect-item__header">
              <span class="prospect-item__name">James Wilson</span>
              <span class="prospect-item__company">DataSync Pro</span>
              <span class="prospect-item__time">1h</span>
            </div>
            <div class="prospect-item__preview">
              "The demo was impressive. Can we set up a trial?"
            </div>
            <div class="prospect-item__meta">
              <span class="status-badge status-badge--active">Live</span>
              <span style="font-size:10px;color:var(--text-muted)">Luna</span>
              <span style="font-size:10px;color:var(--text-muted)">24 msgs</span>
            </div>
          </div>
        </div>
      </div>

      <!-- RIGHT: Conversation View -->
      <div class="conversation-view">
        <!-- Conversation Header -->
        <div class="conversation-view__header">
          <div class="conversation-view__info">
            <div class="prospect-item__avatar" style="width:28px;height:28px;">
              <span class="prospect-item__initial" style="font-size:10px;">MC</span>
            </div>
            <div>
              <div class="conversation-view__name">Michael Chen</div>
              <div class="conversation-view__company">TechFlow Inc. · Head of Sales</div>
            </div>
            <span class="status-badge status-badge--active">Live</span>
          </div>
          <div class="conversation-view__actions">
            <button class="section-header__btn" style="padding:4px 10px;font-size:11px;" onclick="toggleOverride()">✦ Override</button>
            <button class="section-header__btn" style="padding:4px 10px;font-size:11px;">⋯</button>
          </div>
        </div>

        <!-- Message Stream -->
        <div class="conversation-view__body">
          <!-- Sara (agent) message -->
          <div class="msg-bubble msg-bubble--agent">
            <div class="msg-bubble__avatar msg-bubble__avatar--agent">S</div>
            <div class="msg-bubble__content">
              <div class="msg-bubble__header">
                <span class="msg-bubble__sender">Sara (CEO)</span>
                <span class="msg-bubble__time">12:34 PM</span>
              </div>
              <div class="msg-bubble__text">
                Hi Michael! Thanks for reaching out. I'd love to learn more about your needs at TechFlow. What specific challenges are you facing with your current sales outreach?
              </div>
              <div class="msg-bubble__footer">
                <span class="msg-bubble__action">✓ Approved by protocol</span>
                <button class="msg-bubble__override-btn">Override</button>
              </div>
            </div>
          </div>

          <!-- Prospect message -->
          <div class="msg-bubble msg-bubble--prospect">
            <div class="msg-bubble__avatar msg-bubble__avatar--prospect">M</div>
            <div class="msg-bubble__content">
              <div class="msg-bubble__header">
                <span class="msg-bubble__sender">Michael Chen</span>
                <span class="msg-bubble__time">12:36 PM</span>
              </div>
              <div class="msg-bubble__text">
                Hi Sara! We're a B2B SaaS company with a 5-person sales team. We spend about 20 hours a week on cold outreach alone. Looking to automate that without losing the personal touch.
              </div>
            </div>
          </div>

          <!-- Sara response -->
          <div class="msg-bubble msg-bubble--agent">
            <div class="msg-bubble__avatar msg-bubble__avatar--agent">S</div>
            <div class="msg-bubble__content">
              <div class="msg-bubble__header">
                <span class="msg-bubble__sender">Sara (CEO)</span>
                <span class="msg-bubble__time">12:37 PM</span>
              </div>
              <div class="msg-bubble__text">
                That's exactly what we built Nodi for. Our AI agents handle the full outreach pipeline while maintaining natural, personalized communication. We've seen teams reduce outreach time by 85% while improving response rates by 3x. Would you like to see a case study from a similar company?
              </div>
            </div>
          </div>

          <!-- Jibon override message (hidden by default) -->
          <div class="msg-bubble msg-bubble--jibon" id="override-message" style="display:none;">
            <div class="msg-bubble__content msg-bubble__content--override">
              <div class="msg-bubble__header">
                <span class="msg-bubble__sender msg-bubble__sender--jibon">Jibon (You) ⭐</span>
                <span class="msg-bubble__time">12:38 PM</span>
                <span class="msg-bubble__override-badge">Override ✦</span>
              </div>
              <div class="msg-bubble__text msg-bubble__text--jibon">
                Michael, great question about maintaining personal touch. We actually built Nodi specifically to solve that. Let me connect you with a case study from a B2B SaaS company that was in a very similar position.
              </div>
            </div>
          </div>

          <!-- Prospect reply after Sara -->
          <div class="msg-bubble msg-bubble--prospect">
            <div class="msg-bubble__avatar msg-bubble__avatar--prospect">M</div>
            <div class="msg-bubble__content">
              <div class="msg-bubble__header">
                <span class="msg-bubble__sender">Michael Chen</span>
                <span class="msg-bubble__time">12:39 PM</span>
              </div>
              <div class="msg-bubble__text">
                That sounds really promising! 85% time reduction would be huge for us. Yes, please share a relevant case study. Also, how long does the setup typically take?
              </div>
            </div>
          </div>

          <!-- Sara reply -->
          <div class="msg-bubble msg-bubble--agent">
            <div class="msg-bubble__avatar msg-bubble__avatar--agent">S</div>
            <div class="msg-bubble__content">
              <div class="msg-bubble__header">
                <span class="msg-bubble__sender">Sara (CEO)</span>
                <span class="msg-bubble__time">12:40 PM</span>
              </div>
              <div class="msg-bubble__text">
                Great questions. Typical setup takes 2-3 days to get your first agent trained on your brand voice and product knowledge. We handle all the configuration — you just provide the source materials. I'll pull that case study for you now. One moment please.
              </div>
              <div class="msg-bubble__footer">
                <span class="msg-bubble__action">⚡ Fetching case study...</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Command Input -->
        <div class="conversation-view__input">
          <!-- Override indicator (hidden by default) -->
          <div class="override-indicator" id="override-indicator" style="display:none;margin-bottom:10px;">
            <div class="override-indicator__icon">✦</div>
            <div>
              <div class="override-indicator__label">Override Mode Active</div>
              <div class="override-indicator__desc">You are speaking directly as Jibon</div>
            </div>
            <button class="override-indicator__exit" onclick="toggleOverride()">Exit</button>
          </div>

          <div class="command-bar" id="command-bar">
            <span class="command-bar__prefix">❯</span>
            <input class="command-bar__input" type="text" placeholder="Type a message, command, or /override..." autofocus />
            <button class="command-bar__btn command-bar__btn--send" title="Send">⏎</button>
          </div>
          <div class="command-hints">
            <span class="command-hint"><span class="command-hint__key">/override</span> Speak as Jibon</span>
            <span class="command-hint"><span class="command-hint__key">/pause</span> Pause agent</span>
            <span class="command-hint"><span class="command-hint__key">/review</span> Flag for review</span>
            <span class="command-hint"><span class="command-hint__key">/escalate</span> Escalate</span>
          </div>
        </div>
      </div>
    </div>
  </main>

  <!-- ====== SLIDE PANEL (360px) ====== -->
  <aside class="slide-panel">
    <!-- Prospect Detail -->
    <div class="slide-panel__section">
      <div class="slide-panel__label">Prospect Detail</div>

      <div class="metric-hero--panel" style="margin-bottom:12px;">
        <div class="metric-hero__label">Company</div>
        <div style="font-family:var(--font-primary);font-weight:500;font-size:18px;color:var(--text-primary);margin-top:2px;">TechFlow Inc.</div>
        <div style="font-family:var(--font-primary);font-size:12px;color:var(--text-muted);margin-top:2px;">B2B SaaS · 50-200 employees</div>
      </div>

      <div class="metric-hero--panel" style="margin-bottom:12px;">
        <div class="metric-hero__label">Sentiment</div>
        <div style="font-family:var(--font-mono);font-weight:500;font-size:22px;color:var(--accent-teal);letter-spacing:-0.02em;margin-top:2px;">Positive</div>
        <div style="font-family:var(--font-primary);font-size:11px;color:var(--text-muted);margin-top:2px;">Engagement score: 87%</div>
      </div>

      <div class="metric-hero--panel" style="margin-bottom:12px;">
        <div class="metric-hero__label">Deal Potential</div>
        <div style="display:flex;align-items:baseline;gap:4px;margin-top:4px;">
          <span style="font-family:var(--font-mono);font-weight:500;font-size:22px;color:var(--text-primary);letter-spacing:-0.02em;">$12k</span>
          <span style="font-family:var(--font-primary);font-size:12px;color:var(--text-muted);">ARR</span>
        </div>
        <div style="display:flex;align-items:center;gap:6px;margin-top:4px;">
          <div style="flex:1;height:3px;border-radius:2px;background:var(--border-default);overflow:hidden;">
            <div style="height:100%;width:42%;border-radius:2px;background:var(--accent-cyan);"></div>
          </div>
          <span style="font-family:var(--font-mono);font-size:11px;color:var(--text-muted);">42%</span>
        </div>
      </div>
    </div>

    <div class="slide-panel__divider"></div>

    <!-- Conversation Stats -->
    <div class="slide-panel__section">
      <div class="slide-panel__label">Conversation Stats</div>

      <div class="slide-panel__metric">
        <span class="slide-panel__metric-label">Duration</span>
        <span class="slide-panel__metric-value">8m 12s</span>
      </div>
      <div class="slide-panel__metric">
        <span class="slide-panel__metric-label">Messages</span>
        <span class="slide-panel__metric-value">12</span>
      </div>
      <div class="slide-panel__metric">
        <span class="slide-panel__metric-label">Avg Response Time</span>
        <span class="slide-panel__metric-value">1.4s</span>
      </div>
      <div class="slide-panel__metric">
        <span class="slide-panel__metric-label">Agent Handling</span>
        <span class="slide-panel__metric-value">Sara (CEO)</span>
      </div>
      <div class="slide-panel__metric">
        <span class="slide-panel__metric-label">Topics Discussed</span>
        <span class="slide-panel__metric-value" style="font-size:11px;color:var(--text-secondary);">Pricing, Features, Case Studies</span>
      </div>
    </div>

    <div class="slide-panel__divider"></div>

    <!-- Related Agents -->
    <div class="slide-panel__section">
      <div class="slide-panel__label">Assigned Agent Team</div>

      <div class="slide-panel__agent-item">
        <div class="slide-panel__agent-dot" style="background:var(--accent-cyan);"></div>
        <span class="slide-panel__agent-name">Sara (CEO)</span>
        <span class="status-badge status-badge--active">Lead</span>
      </div>

      <div class="slide-panel__agent-item">
        <div class="slide-panel__agent-dot" style="background:var(--accent-teal);"></div>
        <span class="slide-panel__agent-name">Zara (Sales)</span>
        <span class="slide-panel__agent-status">Standby</span>
      </div>

      <div class="slide-panel__agent-item">
        <div class="slide-panel__agent-dot" style="background:var(--accent-teal);"></div>
        <span class="slide-panel__agent-name">Vega (Research)</span>
        <span class="slide-panel__agent-status">Pulling case study</span>
      </div>
    </div>

    <div class="slide-panel__divider"></div>

    <!-- Actions -->
    <div class="slide-panel__section">
      <div class="slide-panel__label">Quick Actions</div>
      <div style="display:flex;flex-direction:column;gap:6px;">
        <button class="section-header__btn" style="width:100%;text-align:center;padding:8px;">🔇 Mute Agent</button>
        <button class="section-header__btn" style="width:100%;text-align:center;padding:8px;">📋 Transfer to Another Agent</button>
        <button class="section-header__btn section-header__btn--primary" style="width:100%;text-align:center;padding:8px;" onclick="toggleOverride()">✦ Enter Override Mode</button>
      </div>
    </div>
  </aside>

</div>

<script>
  // Toggle Override Mode
  function toggleOverride() {
    const mainViewport = document.querySelector('.main-viewport');
    const commandBar = document.getElementById('command-bar');
    const overrideIndicator = document.getElementById('override-indicator');
    const overrideMessage = document.getElementById('override-message');
    const commandInput = document.querySelector('.command-bar__input');

    // Toggle override class on main viewport
    mainViewport.classList.toggle('override-active');

    // Toggle override indicator visibility
    const isOverride = mainViewport.classList.contains('override-active');

    if (isOverride) {
      overrideIndicator.style.display = 'flex';
      commandBar.classList.add('command-bar--override');
      overrideMessage.style.display = 'flex';
      commandInput.placeholder = 'Speak as Jibon...';
      // Show the override message with animation by re-triggering
      overrideMessage.style.animation = 'none';
      overrideMessage.offsetHeight; // force reflow
      overrideMessage.style.animation = 'msg-slide-in 180ms cubic-bezier(0.16,1,0.3,1)';
    } else {
      overrideIndicator.style.display = 'none';
      commandBar.classList.remove('command-bar--override');
      overrideMessage.style.display = 'none';
      commandInput.placeholder = 'Type a message, command, or /override...';
    }
  }
</script>

</body>
</html>
```

---

## 8. Design Principles & Constraints

### 8.1 Hard Rules

| Rule | Applies to |
|---|---|
| ❌ No gradients on backgrounds | Any surface layer |
| ❌ No heavy box shadows | All UI elements |
| ❌ No blur effects on main UI | Main viewport, sidebar, panels |
| ✅ Subtle inner glow via `box-shadow` | Key interactive elements |
| ✅ Glassmorphism only on modal overlays | Modals, popovers only |

### 8.2 Grid & Spacing System

- **Grid unit:** 4px
- **Content padding:** 20px in main viewport, 14px inside cards
- **Card corner radius:** 8px standard, 6px for compact items, 4px for tags/badges
- **Stack gap:** 16px between major sections, 8-10px between related items, 4-6px within items

### 8.3 Interaction Patterns

| Action | Feedback | Timing |
|---|---|---|
| Card hover | Border brightens, BG lifts | 150-200ms |
| Click / select | Cyan border, inner glow | 150ms |
| State change (agent) | Status badge crossfade | 300ms |
| Page navigation | Main view fades + slides | 200ms |
| New message arrives | Slides in from below | 180ms |
| Blocked entity | Red pulse | 1.5s loop |

### 8.4 State Transition Map

```
Agent Card:    Standby ──► Active ──► Blocked
                    │                    │
                    └────────────────────┘

Task Card:     Backlog ──► In Progress ──► In Review ──► Completed
                              │                              │
                              └──► Blocked ◄─────────────────┘

Prospect:     Incoming ──► Active ──► Resolved / Escalated
                              │
                              └──► Override (Jibon)
```

### 8.5 Responsive Baseline

Control Room v2 is designed for **1920×1080 minimum**. The layout degrades as follows:

| Breakpoint | Behavior |
|---|---|
| ≥1920px | Full layout: sidebar + main + panel |
| 1440-1919px | Panel collapses via toggle button |
| 1024-1439px | Sidebar collapses to icon-only 52px rail |
| <1024px | Not supported (use desktop) |

---

**End of Design Specification — Nodi AI Control Room v2**

*Draft v1 — awaiting CEO review. This document defines the complete design language: 8 sections, 12 components (all states), 9 animations (all keyframes), full CSS variable system, and a working HTML proof of concept for the Prospect Room.*
