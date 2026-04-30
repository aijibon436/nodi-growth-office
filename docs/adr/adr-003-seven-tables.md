# ADR-003: Why These 7 Tables (Not More, Not Fewer)

## Status
Accepted

## Context
We needed a memory architecture that supports agent learning, coordination, and self-improvement. Every agent knowledge base system design was considered.

## Decision
Exactly 7 tables, split into 2 categories:

### Coordination Layer (3 tables)
| Table | Purpose | Why Not Merged |
|-------|---------|----------------|
| **team_events** | Every action any agent takes | Events are append-only, high volume. Merging with decisions would mix audit logs with decisions. |
| **decisions** | Settled questions with full reasoning | Decisions need update support (superseded_by). Events are immutable. Different lifecycle. |
| **agent_requests** | Cross-agent handoff | Stateful: open → in_progress → resolved. Different schema than events. |

### Memory Layer (4 tables)
| Table | Purpose | Why Not Merged |
|-------|---------|----------------|
| **short_term_memory** | Today's context (24h TTL) | Ephemeral. High write frequency. TTL-based cleanup. Mixing with permanent memory would cause data loss or bloat. |
| **episodic_memory** | What happened — historical events | Medium volume. Append-only with tags. Used for pattern detection. |
| **semantic_memory** | Facts, rules, patterns | Low volume, high value. Needs vector search (pgvector future). Update-in-place with confidence scores. |
| **procedural_memory** | Playbooks, SOPs | Structured markdown. Version-controlled. Reviewed by humans monthly. Completely different access pattern. |

## Why Not Fewer
- Merging events + decisions = mixing immutable logs with mutable decisions. Schema would be messy, indexes would conflict.
- Merging semantic + procedural = mixing facts with playbooks. Different confidence models. Procedural is human-reviewed, semantic is agent-derived.

## Why Not More
- No need for separate "training job results" table — BullMQ stores this.
- No need for separate "agent status" table — derived from latest team_events entry per agent.
- No need for separate "dashboard cache" — Redis handles this.

## Consequences
- **Positive:** Each table has a single, clear purpose. Schema is easy to understand.
- **Positive:** Indexes are targeted (GIN for tags, BTREE for agent_id, DESC on created_at).
- **Negative:** Joining across memory types requires application logic, not a single query.
- **Neutral:** Future migration to add tables is cheap if needed.
