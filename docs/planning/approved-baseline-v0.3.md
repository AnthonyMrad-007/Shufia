> **Historical / superseded detail — 8 December 2026.** Original v0.3 status is historical; read the current attributed baseline before applying it. See [current specification](current-baseline-v0.4.md). The original text below is retained for traceability, not new approval.

# Shufia approved baseline and status rules

Version v0.3 | Prepared 3 December 2026 at 00:29 EET (UTC+02:00) | NK, AM and CS

> Historical baseline. For the 5 December post-response design, read [current baseline v0.4](current-baseline-v0.4.md) and [reconciliation](decision-reconciliation-v0.4.md). Preserve this file for provenance; its blanket deferred statuses do not override AM's subsequent responses.

## Approved scope
- Shufia is an English-core Android app. Arabic is optional. Shufia Admin is a separate mobile package on shared backend infrastructure, with independent staff access and 2FA.
- Initial market direction is Lebanon/Middle East; specific country eligibility and access for ages 16–17 are not approved rollout policies.
- Food and non-prescription/non-medical cosmetic/personal-care products are in scope, with a bounded demonstration catalogue. Edge categories await team decision.
- Stack: Flutter/Dart, Express/Node.js, PostgreSQL, modular backend, background workers, database-backed durable jobs and separate Redis cache/limiter instances. Hybrid AI direction is approved; exact services are not.
- One scan feature supports barcode and label reading, plus a label-difference report action. Up to two product captures per photo and two queued photos are approved; pending photos expire after 24 hours. Upload defaults are automatic on allowed connectivity, mobile data off, user-configurable.
- Private provisional products and manual text corrections are supported; user edits are not automatically shared reviewed facts. Show only the successful result when only one of two products succeeds.
- General numerical product scoring is separate from personal compatibility, with prominent important findings. Scoring methodology, incomplete-data decisions and comparison eligibility details remain deferred.
- Catalogue search uses product name, brand and category. Same-purpose comparisons are supported; exact slots and persistence remain deferred.
- Profiles declare allergies, restrictions and preferences. Quick mandatory onboarding requires explicit declared/none-declared/unanswered distinctions. Allergy conflicts gate normal access until explicit resolution.
- Guests synchronize pseudonymous profiles/history/purchases/preferences/recommendations and can import when registering or signing into an existing consumer account. Exact quotas, merge details and lifecycle are deferred.
- Google, Apple and verified email/password consumer sign-in are approved. Persistent sessions are required; exact session rules/account linking are deferred. Matching staff/consumer email does not join privileges.
- Separate dated self-reported purchases; no stores/prices in purchase records. Tried without purchased is allowed. Category-specific experience ratings use 1–5, with one editable current review per user/product. Formulation/review merge details and visibility remain deferred.
- One optional purchase reminder with a disable setting. Pending-photo reminders at 18:00 and 21:00 within the retention window. Exact timing interpretation/aggregation is deferred.
- Registered-only, read-only chatbot; Ask Shufia contextual action on product/comparison screens. Relevant profile/scans/ratings retrieved automatically. Rolling-window usage allowance is required; accounting, extra context and external data flows are deferred.
- Staff permission families are separate: catalogue editing, evidence approval, aggregate analytics and staff-account administration. Publication workflow and access provisioning are deferred.
- Retry-before-apology is approved, but the initial-attempt-plus-three interpretation and exact retry mechanics remain B4 team decisions.
- GitHub branches, reviewed merges, installable demo builds, security/evaluation documentation and final submission on 16 April 2027 remain requirements.

## Status discipline
| Status | Meaning |
| --- | --- |
| Approved | Explicit prior user choice, constrained by unresolved detail below |
| Deferred A–G | Team must decide the interpretation/rule; no recommendation adopted |
| Proposed architecture | Candidate structure enabling approved scope; not a product approval |
| Observed repository | Verified at the cited commit; not evidence of a running feature |
| Research dependency | Requires AM/team evidence, licensing review or validation |

D01–D40 in the historical register mix approvals and proposals. This status summary governs how that history is interpreted; it does not close G4 or rewrite the submitted proposal.
On December 3 the repository exists and is accessible; earlier repository-pending notes are historical. The scaffold documents external catalogue work, but that work is not delivered/verified in this pack. AM should bring the latest checkpoint rather than assuming it does not exist.

## Requirements traceability to team groups
| Area | Register references | Deferred review |
| --- | --- | --- |
| Assessment | D05–D08, D19, D26, D32, D35 | A1–A6, G1–G3 |
| Capture and processing | D04, D12, D17, D31–D33 | B1–B6 |
| Identity and import | D09–D11, D19, D23–D27 | C1–C5 |
| Discovery and feedback | D16, D18, D21–D22, D29, D34–D39 | D1–D5 |
| Notifications | D12, D20 | E1–E3 |
| Staff and infrastructure | D02, D11, D30, D40 | F1–F3 |
| Scope/research/status | D03, D07–D08, D13–D15, D21, D23–D24, D28–D29 | G1–G4 |
