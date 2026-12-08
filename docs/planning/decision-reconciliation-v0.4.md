> **Historical / superseded detail — 8 December 2026.** Later session/runtime/security and identity-email approvals are consolidated separately; earlier AM rows remain historical source attribution. See [current specification](source-reconciliation-2026-12-08.md). The original text below is retained for traceability, not new approval.

# Shufia decision reconciliation v0.4

Version v0.4 | Updated 5 December 2026 | NK, AM and CS

Source commit: [0857310a8a64a000466b56b02e9fc3dd6cc91874](https://github.com/AnthonyMrad-007/Shufia/commit/0857310a8a64a000466b56b02e9fc3dd6cc91874). Read [AM responses](am-responses-v0.3.md), [handoff](am-sprint-handoff-v0.3.md) and [notification extension](notification-engagement-proposal-v0.3.md).

## Authority
NK's 5 December instruction authorizes proceeding with design from the supplied answers. Source records explicitly attribute them to AM; this consolidation does not invent CS sign-off or scientific/legal approval. All 32 questions have responses, including continued research/engineering holds. The old blanket deferral is historical, not the current status of every subdecision.
The v0.3 response files and source snapshots remain unchanged. New logical/API/SSE details are proposed engineering refinements, distinguishable from the recorded product directions.

| ID | Recorded direction used for design | Remaining boundary |
| --- | --- | --- |
| A1 | Evidence-based objective recorded; numerical method remains open. | Formula, scale, weights, hierarchy, nutrition contribution, validation and minimum inputs. |
| A2 | Withhold a score when essential inputs are missing; viewing/recording remains available. | Threshold tied to A1. |
| A3 | Check answered declarations and disclose partial/unknown scope. | No overall suitability claim from unanswered fields or uncertain product data. |
| A4 | Hard allergies/restrictions constrain eligibility; soft preferences rank. | Uncertain product evidence remains uncertainty, not compatibility. |
| A5 | Private corrected input/version/provenance stays private and provisional. | Shared publication still needs reviewed change. |
| A6 | Higher general score cannot override conflict/uncertainty in suitability. | Score and personal finding remain separate. |
| B1 | Barcode request/response fast path; photo upload -> OCR -> essential confirmation -> assessment. | Reliable catalogue match has no photo upload or OCR requirement. |
| B2 | Explicit product-photo/region associations; additional label views supported. | Detailed region/association UI still design work. |
| B3 | Immediate successful result; failed cards hidden with brief failure notice/retry. | Adds AM's brief notice to NK's successful-card-only presentation. |
| B4 | One initial attempt plus three transient retries, coordinated per product operation. | Backoff, timeout and manual retry budgets remain engineering values. |
| B5 | Pending slot frees on confirmed server acceptance; 24h expiry applies before upload acceptance. | Expiry during transfer, queue scope and accepted-job lifecycle/retention remain open details. |
| B6 | Third pending photo blocked with upload/discard choices; max two products/photo; restart preservation; retake unreadable capture. | Accepted-work cancellation semantics remain open; completed results preserved. |
| C1 | Guest browse/scan/profile/history/purchases/recommendations; registered-only ratings/reviews and chatbot. | Abuse quotas remain configurable but unset. |
| C2 | Add distinct allergies, normalize aliases; true none-versus-listed conflict prompts; unanswered never silently clears allergy. | Exact normalization registry and scalar preference conflicts remain engineering detail. |
| C3 | Optional preview/confirm import, resolve conflicts, atomic commit, resumable interruption without partial committed changes/duplicates. | Detailed staging protocol proposed below; conflict gate remains authoritative. |
| C4 | Protected guest credential; proof of both principals; migration retires guest credential; warn of device-loss/uninstall access loss. | No retention period or guaranteed accountless recovery approved. |
| C5 | Proof-based consumer-provider linking, separate staff identity, revision-conflict detection. | Specific provider/recovery/session mechanics remain open. |
| D1 | Two same-purpose comparison slots persist across navigation/restart until cleared/replaced; isolate user/session. | Unknown group gets basic facts without winner. |
| D2 | Retain dated original result; flag relevant changes and offer current reassessment. | Retention/deletion still controls historical data lifetime. |
| D3 | Review belongs to formulation/version; one current per user/product with revisions; merged-review collision prompts; preserve purchases. | Visibility/moderation and retention remain open. |
| D4 | Scan, buy, try and rate are separate; editable purchase date defaults to user-local today. | Criteria per category remain unset; no stores/prices. |
| D5 | Registered read-only cited assistant may retrieve relevant profile/scans/ratings/purchases; selected product/comparison attached; partial interrupted replies retained; logical-request retries avoid duplicate charges. | Additional-context selection semantics, quota/refund details and external transfer approval remain open. |
| E1 | Queue-level pending-photo reminders 18:00/21:00 device-local; permission-gated; suppress after upload/discard/expiry. | No ordinary barcode queue reminder; denied permission does not block app. |
| E2 | One grouped next-day 18:00 follow-up for successfully viewed products with unanswered purchase state; no duplicates from repeated scans; suppress after answer/dismissal. | Future formulation/repeat-opportunity suppression identity still needs definition. |
| E3 | Independent photo/purchase controls and master control; generic lock-screen previews. | Engagement extension has separate optional category and caps. |
| F1 | Invited staff, separate grants/revocation, 2FA/recovery codes, different publication approver and audit. | Bootstrap identities/process and lost-2FA recovery still open. |
| F2 | Aggregate usage/success/miss/completeness/comparison metrics; optional acquisition/broad location; no precise GPS default; small-group suppression. | Metric definitions, granularity, suppression threshold and retention unset; not market share. |
| F3 | HTTP request/response barcode lookup; HTTP/SSE processing/chat direction; durable job state; reconnect without duplicate work; partial replies/cancellation where feasible. | Event/auth/replay and cancellation details are proposed engineering contracts. |
| G1 | Lebanon first; other countries deferred; conditional 18+ initial launch direction; synthetic development profiles. | Real-data/privacy/legal/retention/hosting/transfer review not complete. |
| G2 | Packaged food/non-medical personal care; supplements and medicines excluded; English UI; English/Arabic/French label-reading targets. | Borderline categories and language/local coverage require testing/review. |
| G3 | Registered structured ratings first; public free text/reputation deferred; OCR/barcode/ranking/grounding evaluation. | Public structured display not assumed; targets/budgets measured first; no paid commitments. |
| G4 | Versioned attribution and supersession; accepted stack plus exact-dependency license checks. | NK/CS agreement not independently recorded in AM's source; research holds stay explicit. |

## Scope changes and tensions to keep visible
- B3 adds a brief failure notice/retry while retaining only successful product cards. This is an AM refinement of NK's earlier display instruction, not an invented failed-product card.
- D5 includes purchase-history retrieval and says additional context is explicitly selected. Working design distinguishes automatic relevant authorized history from additional user-attached product references; exact boundary needs clarification before a client is implemented.
- G1 narrows rollout to Lebanon first and a conditional 18+ direction; it does not establish legal eligibility.
- G2 makes Arabic/French label reading capability targets while keeping English UI. It does not declare OCR accuracy achieved or make Arabic UI mandatory.
- Structured ratings first does not decide public display of individual ratings or aggregates.
- The separate engagement category expands notification scope under AM's explicit acceptance. It does not authorize new telemetry/provider personal-data flows.

## Engagement extension carried forward
Optional Tips and product updates category; useful unfinished-comparison, meaningful product-update, user-chosen shopping, reviewed-tip and bounded return triggers. At most two engagement pushes per rolling seven days and at least 72h apart; engagement quiet hours 21:00–09:00 local. Suppress on days with scheduled service reminders, in foreground, invalid/stale/completed/dismissed targets or missing permission. User-chosen shopping reminders count toward the cap.
After two delivered engagement notifications with no linked action within seven days of each, pause unsolicited engagement until voluntary return/preference change. No catch-up bursts. Service reminder times stay separate; the 21:00 pending-photo reminder is not moved by engagement quiet hours.
These are accepted-by-AM testable product choices, not scientifically established optima. Measurement/experiments need privacy approval, baseline/power planning and budget; no campaign is enabled.

## Residual dependency register
| ID | Open item | Blocks |
| --- | --- | --- |
| R01 | Scoring method, inputs, evidence validation and input threshold | Numerical score implementation and claims |
| R02 | Privacy/retention/deletion/consent/age/hosting/external transfer review | Real sensitive profiles, external personal-context processing and launch |
| R03 | Expiry during transfer, queue ownership scope, accepted-job lifecycle/cancellation | Final capture state/API details |
| R04 | Timeout/backoff/manual retry, guest quotas and remaining session/recovery values; opaque tokens, weekly password/provider prompts, independent multi-device timers and offline captures while sign-in is due accepted by NK on 6 December | Final admission/abuse/auth operational configuration |
| R05 | Category criteria, public structured visibility/moderation, review lifecycle | Final feedback/public reputation behavior |
| R06 | AI allowance units/window/budget, reservation/refund and extra-context boundary | Production chatbot accounting/context contract |
| R07 | Staff bootstrap, recovery and designated identities | Staff provisioning/release |
| R08 | Analytics definitions/geography/suppression/retention and notification duplicate identity | Final analytics/notification implementation |
| R09 | Latest catalogue artifacts, provenance/rights, local and multilingual held-out test sets | Provider integration, evaluation and coverage claims |
| R10 | Resource budget and measured acceptance targets | Paid commitments and final performance/evaluation acceptance |

## Progress
This pass advances requirements, state design, logical persistence and contract fragments. It does not deploy, provision staff, collect upstream catalogue data, change dependency licensing or implement app features.
