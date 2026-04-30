# Nodi Growth Control Room V1 - UX & Wireframe Definition

**Project:** Nodi Growth Control Room V1
**User Type:** Founder & CEO Agent (Desktop First)
**Status:** Draft - Wireframe Definition

---

## 1. Desktop-First Layout Definition
- **Viewport:** Base design targets 1440px desktop screens (min 1024px). Mobile responsiveness is explicitly cut for V1.
- **Structure:** 
  - **Left Sidebar:** Fixed navigation column (250px wide).
  - **Top Header:** Contextual header for breadcrumbs, page title, and global actions.
  - **Main Content:** Fluid width utilizing a 12-column grid. Constrained max-width to prevent severe stretching on ultrawide monitors.
- **Visual Style:** Functional, zero-clutter, utilitarian. SaaS aesthetic with high contrast for actionable elements.

## 2. Navigation Structure
- **Global Sidebar (Left - Fixed)**
  - **Brand/Logo:** Nodi Growth Office
  - **Main Menu:**
    - 📊 Overview (Home)
    - 📋 Experiment Board (Kanban)
    - 🛑 Approval Gateway (Queue)
  - **Bottom Area:**
    - Settings / User Info (Read-only)
    - Theme Toggle

## 3. Page Layouts (Text-Based Wireframes)

### Page A: Overview / Home
*Optimized for a 5-second check-in.*
- **Header:** "Control Room Overview" | Current Date | `[ + New Initiative ]` (Primary Action)
- **Top Row (Metrics - 100% width, 3 columns):**
  - Card 1: North Star Metric Snapshot
  - Card 2: Growth Velocity (Tasks Completed this week)
  - Card 3: Approval Bottleneck Indicator (Avg time in Pending state)
- **Main Split View:**
  - **Left Pane (60% width): Active Priorities**
    - Clean, dense data table listing Top 5 "In Progress" initiatives.
    - Columns: ID | Title | Owner | Days Active | Status
  - **Right Pane (40% width): Action Center (Approvals)**
    - Stacked card list of "Pending Approval" tasks.
    - Each card displays: Title, Submitter, Time Waiting, and a `[ Review ]` shortcut button leading directly to the Approval Gateway.

### Page B: Experiment Board
*Optimized for operation management and workflow tracking.*
- **Header:** "Experiment Board" | Filter: `[ By Owner ]` | `[ + New Initiative ]`
- **Board Area (Horizontal Scroll, 4 Columns):**
  - **Backlog:** Ideas/Drafts (Cards: Title, ID)
  - **In Progress:** Active tasks (Cards: Title, Owner avatar, Time in State)
  - **Pending Approval:** Blocked tasks (Cards visually highlighted in Amber. Title, Approver Required)
  - **Done/Live:** Executed tasks (Cards: Title, Date Live)

### Page C: Approval Gateway
*Optimized for rapid review and decision execution.*
- **Header:** "Approval Gateway" | Filter: `[ All / Pending ]`
- **Split Pane Layout:**
  - **Left Sidebar (30% width):** Interactive queue list of pending requests. Selected item is highlighted. Shows Initiative Title & Submitter.
  - **Right Detail View (70% width):** Data pane for the selected request.
    - **Meta Block:** Title, Submitter, Date Submitted, Source ID.
    - **Spec/Content Viewer:** Large scrollable area rendering Markdown specs or task details.
    - **Action Footer (Fixed to bottom):** 
      - Note Input: `[ Optional Rejection Feedback... ]` (Text area)
      - Buttons: `[ Reject with Notes ]` (Destructive/Red) | `[ Approve Initiative ]` (Success/Green)

## 4. Components List
*Suggested Stack: React, Tailwind CSS, Shadcn UI*
- **Layout:** Sidebar menu, Topbar, Main Container, Resizable Split-Panes.
- **Cards:** Metric KPI Cards, Kanban Draggable Cards.
- **Data Display:** Clean Tables (no pagination for MVP, simple max limits), Markdown Renderer for specs.
- **Feedback/Indicators:** 
  - Status Badges (Backlog: Slate, In Progress: Blue, Pending: Amber, Approved: Emerald).
  - Empty State Illustrations/Icons.
- **Interactive:** 
  - Buttons (Primary, Secondary, Success, Destructive).
  - Modal/Dialog for "+ New Initiative".
  - Textarea/Inputs for forms and rejection notes.

## 5. User Flow (Core Loop)
1. **Creation:** Team member clicks `[+ New Initiative]` globally -> Fills out modal -> Task appears in Backlog/In Progress.
2. **Progression:** Owner drags card to "Pending Approval" on the Kanban board.
3. **Founder Review Loop (Zero Waste):**
   - Founder opens Dashboard (Overview).
   - Sees 2 items in "Pending Approvals" widget -> Clicks the top one.
   - Routes to Approval Gateway with task pre-selected.
   - Reads the spec in the detail pane.
   - Clicks `[ Approve ]`.
   - *Crucial UX Step:* System automatically selects the *next* item in the pending queue. No going back to the menu required.

## 6. Data Display Structure
- **Visual Hierarchy:** Large bold typography for top-level KPIs. Actionable buttons hold the heaviest visual weight (color). Meta-data (Dates, IDs) use muted, smaller typography (text-gray-500).
- **Semantics:** Color is reserved *only* for status meaning and actions. Backgrounds remain neutral (white/gray/dark slate). 

## 7. Founder Usability Recommendations
- **Minimal Clicks:** Do not hide primary actions in dropdowns or "meatball" (...) menus. If an approval is needed, the button should be instantly visible on the card or detail pane.
- **Keyboard Shortcuts:** Implement power-user shortcuts for the Approval Gateway.
  - `Cmd/Ctrl + Enter` = Approve
  - `Cmd/Ctrl + Backspace` = Reject
  - `Up / Down Arrows` = Navigate pending queue
- **Focus:** No distracting animations or visual noise.

## 8. Empty States
- **Overview (Approvals Widget):** "All caught up. Zero bottlenecks." (with a green checkmark or coffee cup icon).
- **Experiment Board (Empty Column):** "No tasks in this state." (with a dashed border drop zone).
- **Approval Gateway (No Pending):** "The queue is clear. Go build." centered in the main pane.

## 9. Handoff Notes for Frontend Engineer
- **UI Libraries:** Rely heavily on pre-built UI components (Shadcn/Tailwind UI) to match the MVP speed constraint. Do not build custom selects or modals.
- **State Optimism:** When an initiative is Approved/Rejected or moved on the Kanban board, update the UI instantly (optimistic UI) before the database confirms, keeping the app feeling lightning-fast.
- **URL Routing:** Ensure the Approval Gateway supports deep linking via URL params (e.g., `/approvals?id=123`). The Overview widget needs to link directly to specific approval tasks.
- **Markdown:** Use `react-markdown` or similar with Tailwind Typography (`prose`) plugin for the Spec viewer in the Approval Gateway to ensure readable formatting.
