# Workflow Types — Nodi AI Agent Runner

## Two Workflow Types

### STRICT — Full review chain required
Used for: anything that reaches a real human or goes public

Approval chain:
Agent → Commander/PM → CEO → Jibon (Telegram approval)

Revision loop:
Jibon rejects → CEO → Commander/PM → Agent → resubmit

### FAST TRACK — Auto-approved if output meets criteria
Used for: internal work, research, reports

Approval chain:
Agent → Commander/PM → done (no CEO, no Jibon)

Revision loop:
PM rejects → Agent → resubmit (max 2 attempts)

---

## Workflow Registry

### STRICT Workflows

1. design-review
   UI/UX → PM review → CEO review → Jibon approval → Frontend builds

2. cold-email-approval
   Cold Email Agent writes → Content Commander reviews →
   Brand Voice Guardian checks → CEO approves → Jibon approves → send

3. whatsapp-message-approval
   Sara writes → Humanization Reviewer checks →
   Content Commander approves → send

4. proposal-approval
   Proposal Agent writes → Sales Commander reviews →
   CEO approves → Jibon approves → send to prospect

5. strategy-review
   CSO/CGO writes → CEO reviews → Jibon approves → execute

6. pricing-decision
   CSO recommends → CEO reviews → Jibon approves → implement

7. partnership-outreach
   Partnership Agent drafts → CEO reviews → Jibon approves → send

### FAST TRACK Workflows

1. lead-research
   Lead Research → Sales Commander reviews → done
   Output: saved to outputs/leads file

2. contact-enrichment
   Contact Enrichment → Lead Research reviews → done
   Output: updated lead file

3. intent-signal-hunting
   Intent Signal Hunter → Sales Commander reviews → done
   Output: saved to outputs/intent-signals file

4. internal-report
   Any analytics agent → Analytics Commander reviews → done
   Output: saved to outputs/reports

5. content-repurposing
   Content Repurposing Agent → Content Commander reviews → done
   Output: saved to outputs/content

6. data-cleanup
   Data Cleanup Agent → Analytics Commander reviews → done
   Output: cleaned file saved

7. system-monitoring
   Monitoring Agent → Growth Ops Commander reviews → done
   Auto-escalates to CEO only if critical issue found

8. sprint-planning
   PM runs capacity check → PM synthesizes plan →
   CEO reviews → Jibon approves → build starts
   (Sprint planning is fast track until CEO review step)

---

## Workflow Status Values
- pending: created, not started
- running: agent working on current step
- review: waiting for reviewer
- revision_requested: sent back for changes
- approved: passed current step
- awaiting_jibon: waiting for Jibon Telegram reply
- complete: all steps done
- blocked: stuck, needs human intervention

---

## Telegram Message Format to Jibon

STRICT approval request:
---
Approval needed from Jibon

Workflow: [workflow name]
Current step: [step description]
From: [agent name]
Summary: [2 line summary of what was produced]
Preview: [URL if applicable]

Reply:
approve - continue
revise: [your notes] - send back
---

Blocker alert:
---
BLOCKER - [agent name] is stuck

Task: [task title]
Blocked on: [what is needed]
Waiting for: [human action required]
---

Morning briefing (8am daily):
---
Good morning Jibon.

Overnight activity:
- [bullet: what agents did]

Needs your decision:
- [bullet: pending approvals]

Top priority today:
[one sentence]
---
