# Source precedence and unresolved overlaps

Version v0.4 | Consolidated 8 December 2026 | Asia/Beirut | Design baseline; implementation pending

## Authority
1. The submitted proposal fixes the academic commitment; later explicit NK changes/approvals fix current design direction.
2. Latest explicit deferrals stay held even where an earlier draft proposed a default. AM-dependent integration/data/model choices require his delivered evidence.
3. AM A1–G4 responses and the engagement extension retain their named attribution. NK’s instruction to proceed permits design from the supplied answers; it does not manufacture CS sign-off, legal review or scientific validation.
4. The 8 December meeting workbook is an option inventory, not a new approval ledger. Its recommendations cannot overwrite recorded responses or the approved runtime/session design.
5. Historical v0.3 snapshots and prior commits remain provenance. A merge/push changes repository contents, not the scientific or legal status of a proposal.

## Source anchors
| Source | Meaning | Use |
| --- | --- | --- |
| Submitted proposal, sections 4/8 and evaluation commitments | Private source, reviewed; IDs/private original excluded from public Git | Android/English demo, Flutter/Express, both product groups, real ML, OCR/ranking/grounding evaluation |
| D01–D40 historical register | [Snapshot](source-snapshots/decision-register-v0.3.md) | Early scan/profile/feedback/navigation approvals; superseded mechanics are not current |
| A1–G4 AM answers | [Recorded responses](am-responses-v0.3.md) | Individual dispositions and explicit remaining holds |
| AM engagement extension | [Recorded proposal/acceptance](notification-engagement-proposal-v0.3.md) | Optional tips/updates direction and initial AM-only testable cadence |
| Earlier v0.4 branch | [Source commit e480ad7](https://github.com/AnthonyMrad-007/Shufia/commit/e480ad77f34bfc08043ad549f68b50f5ac812cbd) | Prior three ADRs and session proposals; superseded values remain recoverable in history |
| Later NK chat approvals | [Consolidated DEC register](decision-register-2026-12-08.md) | Current session, jobs, persistence, contracts, journal, security and identity-email decisions |
| 8 December meeting package | [Package and reconciliation](meetings/2026-12-08/README.md) | 106 open/review questions, eight criteria per option; no option auto-approved |

## Explicit supersession
| Earlier text | Current design | Reason / reference |
| --- | --- | --- |
| Website plus mobile / iOS core | Mobile-only; Android consumer required | Later mobile-only instruction; DEC-001 |
| Backend JavaScript unspecified | TypeScript | Explicit language choice; ADR 0001 |
| One database suggestion | AppDB plus CatalogueDB | Explicit two-logical-DB choice; ADR 0003 |
| JWT candidate | Opaque Shufia sessions | Explicit selection; ADR 0002 |
| Proposed 15-minute consumer access; hard weekly credential cutoff | 1-hour access, 30-day refresh inactivity, weekly proof deferred through ongoing use | Later explicit continuity/session approvals; lifecycle specification |
| Durable PostgreSQL dispatch without broker as sole delivery design | PostgreSQL truth plus RabbitMQ/outbox, five workload queues | Later distributed-work approvals; durable-work and identity-email |
| All A–G sections simply unresolved | All have AM responses; residual choices remain individually open | AM response record plus later deferrals |
| Flutter MVVM/Riverpod/navigation as recommendations | Flutter implementation choices all team TBD | Explicit later deferral |
| Scientific depth or scoring details inferred from general ambition | Evidence depth and numerical method held | Explicit NK deferral and AM A1/A2 |
| Library-only meeting files | Repository distribution copies plus README/reconciliation | Current user explicitly authorizes consolidation and push |

## Review tensions, not silent reversals
The meeting workbook proposes guest discovery options (I01), persistence choices (U06), extra-photo association (D09), canonical feedback handling (F04), purchase defaults (F06), reminder aggregation/timing (U08/F07/F08), region/age (P01), label languages (G04), and feedback visibility (F01). AM already answered material portions of these. Read the [card-level overlay](meetings/2026-12-08/reconciliation.md) before voting. A new joint team choice may adopt or change AM’s direction, but must say which and why.

The original 106-card pack is preserved as a dated preparation artifact. Its universal “open” note fields are blank meeting records, not evidence that prior answers do not exist. Package-only references to a GitHub freeze describe its creation context; the current user request supersedes that freeze for this documentation push, not for deployment or merging.

## Worktree preservation
Earlier local worktrees are left intact. This consolidation starts from the existing remote PR head in an isolated worktree. Earlier committed design fragments remain; no unrelated staged work is swept into the new commit. Prior API/schema fragments are not complete contracts and do not become physical migrations merely because documentation is consolidated.
