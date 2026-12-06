# Shufia architecture verification matrix

Version v0.4 | Architecture refinement dated 6 December 2026
Status: planned design acceptance evidence. None of the runtime/security cases below has been executed in this repository scaffold.

| ID | Invariant | Proposed verification | Boundary/owner module |
| --- | --- | --- | --- |
| ARC-01 | Consumer/guest credentials cannot grant staff authority | Same email, forged app header and consumer session rejected for staff command | Identity/access |
| ARC-02 | Staff privilege requires current 2FA/capability and distinct publication reviewer | Pre-2FA, revoked capability, self-approval and stale draft cases rejected | Staff publication |
| ARC-03 | Every private child belongs to an authorized parent/principal | Cross-user extraction/profile/message/purchase references rejected | Module repositories |
| ARC-04 | Import is atomic, revision-bound and resumable | Interrupt/replay/concurrent-profile change yields one consistent outcome; guest retirement accompanies commit | Profiles/import |
| ARC-05 | Idempotency binds concrete target and request content | Same key on different operation IDs cannot replay the wrong cancellation/result | Processing/platform |
| ARC-06 | Stale worker cannot publish | Expired/reclaimed lease, cancellation or revoked policy blocks a late commit | Processing |
| ARC-07 | Product retry budget is coordinated | API/worker/provider retries do not multiply initial-plus-three budget | Processing/adapters |
| ARC-08 | Shared cache contains no personalized full responses | Two principals share a product cache hit but receive separately authorized compatibility | Catalogue/assessment |
| ARC-09 | Withdrawal ordering is defined and enforced | A current selection begun after withdrawal commit excludes withdrawn evidence; in-flight semantics documented | Evidence/cache |
| ARC-10 | Dependency failure is not scientific success/no-match | Provider timeout, database outage and absent method yield typed honest states | Adapter/assessment |
| ARC-11 | SSE reconnect is observation, not new inference | Duplicate events/cursor replay deduplicate; expired/revoked/foreign operation access rejected | Progress/assistant |
| ARC-12 | Logging and provider payloads minimize private content | Structured logs/generic notifications exclude tokens, raw allergy text and private images/chat | Operations/adapters |
| ARC-13 | Database privilege boundaries match runtime responsibilities | Runtime DDL, catalogue-to-profile access and model direct DB access denied under chosen physical design | Data/platform |
| ARC-14 | Runtime validation remains required regardless of language | Malformed and semantically inconsistent external payloads rejected before domain use | Contracts/API |
| ARC-15 | Account switches do not expose previous private state | Compare/history/queue/stream/notification state reconciled to the active principal | Mobile/identity |
| ARC-16 | Unknown operational settings cannot imply unlimited access | Missing admission/lifecycle/provider policy fails readiness or denies affected new work | Configuration/platform |
| ARC-17 | Silent renewal cannot postpone the weekly prompt | Advance a controlled clock across seven days; renewal leaves the qualifying full-authentication timestamp unchanged. Verify independent device timers, allowed offline captures, no upload while due and proposed stream boundary behavior | Identity/mobile |
| ARC-18 | Concurrent refresh has one successor and no duplicate command | Race refresh attempts and simulate crash/lost response; prove single-use rotation and the documented fresh-sign-in fallback | Identity/mobile |
| ARC-19 | Recovery and logout affect the intended realm and sessions | Reset password, revoke one/all consumer sessions, reuse reset links and attempt staff substitution; required sessions become invalid and staff identity remains separate | Identity/recovery |
| ARC-20 | Transport failure is not credential failure | Network timeout, HTTP 429 and authority/limiter outage retain the local queue and never grant access or silently change accounts | Mobile/platform |

## Evidence classification
The existing 27 synthetic JSON Schema cases validate only the v0.4 structural fragments. They do not prove the cases above. Foundation CI checks repository files/whitespace; it does not prove sessions, grants, migrations, streaming, threat defenses or model quality.
Final workload targets, retention, replay lifetime, quota units and provider rights remain the recorded residual dependencies. Acceptance tests must be tied to the implemented route/service/permission configuration when those exist.

## This architecture pass
Complete documentation links/status checks and repository-required checks before publication. Do not invent runtime test results, rerun unrelated application tests that do not exist, or turn a proposed ADR into an accepted decision without an answer.

## Documentation checks recorded 6 December 2026
Repository foundation check passed for 100 tracked files; staged whitespace check passed. All 32 relative links in the nine changed documents resolved, ARC-01 through ARC-16 were present once, and the three ADRs remained proposed at that earlier check. NK subsequently accepted ADR 0003 (two databases) and ADR 0002 (opaque tokens with weekly prompts); NK subsequently accepted TypeScript in ADR 0001 and the per-device/offline session rules. Mermaid source fences were balanced; no renderer test was performed.
The operation/assessment/declaration fragments and their 27 prior synthetic cases are unchanged and were not rerun for this documentation-only refinement. None of ARC-01–ARC-20 is claimed as an executed runtime test.
