# Shufia current design baseline v0.4

Version v0.4 | Updated 6 December 2026 | NK, AM and CS

Read [reconciliation](decision-reconciliation-v0.4.md) for all 32 dispositions and residual R01–R10. This is a design consolidation from AM's recorded responses following NK's instruction; source attribution and explicit holds remain intact.

## Database decision recorded 6 December 2026
NK selected one application database for identity, user activity and application runtime, and another database for the catalogue. See [ADR 0003](../adr/0003-database-layout.md). This does not choose two physical servers. Cross-database references/publication need explicit engineering contracts; all selected private guest-import data remains in the application database.

## Session decision recorded 6 December 2026
NK selected opaque Shufia tokens and weekly password prompts, with multiple devices and a separate weekly sign-in timer per device/session. See [ADR 0002](../adr/0002-application-sessions.md) and the [session/access specification](../architecture/session-access-spec-v0.4.md). Silent renewal must not postpone the weekly prompt. Google/Apple accounts sign in again through their provider weekly, without an extra Shufia password. Offline captures remain allowed when the weekly prompt is due, under existing queue limits; uploads and authenticated server actions wait for sign-in. See the [lifecycle design](../architecture/session-lifecycle-v0.4.md). Exact provider reauthentication mechanics, remaining expiry behavior and other lifecycle values remain open; staff 2FA and guest access remain independent.

## Product and platform
Android Shufia and distinct Shufia Admin packages; Flutter/Dart, Express/Node.js with TypeScript (ADR 0001 accepted by NK on 6 December), PostgreSQL, modular API/background workers and PostgreSQL durable jobs. Separate Redis cache/limiter instances remain the intended design. Preserve AM's apps/mobile, apps/api, services/catalogue-worker, packages/contracts, database and infra paths.
Lebanon first, conditional 18+ launch direction; English UI. Packaged food/non-medical personal care; supplements/medicines excluded. English/Arabic/French OCR are tested capability targets, not delivered functionality. Other markets and borderline categories await review.

## Core flows
1. Barcode lookup is ordinary request/response with sourced catalogue candidates/results; it does not upload a photo, run OCR or consume pending-photo queue slots.
2. Unknown/incomplete/different labels use explicit photo/product-region associations, permitted automatic upload, OCR, uncertain-essential-text confirmation and provisional assessment.
3. Two pending photos, at most two products/photo, 24-hour pending retention; free slot on confirmed server acceptance. Accepted work has a separate lifecycle. Mobile data remains off by default.
4. Show successful partial results immediately, hide failed cards and provide a brief failure/retry notice. One initial product attempt plus three transient retries; timing/manual retry values remain open.
5. Guest synchronized browse/scan/preferences/history/purchases/recommendations; registered-only rating/review submission and chatbot. Same explicit unknown/none/declared onboarding.
6. Optional guest import previews, resolves conflicts, and commits atomically/idempotently. Add distinct allergies; never let unanswered silently clear one. Gate normal access after detected conflict until explicit resolution. Retire imported guest credentials after success.
7. Two same-purpose comparison slots persist until cleared/replaced, isolated to the principal/session. Unknown group permits facts without a winner.
8. Dated historical assessment stays identifiable; on reopening, flag profile/formulation/evidence changes and offer current reassessment. This is bounded by final privacy retention.
9. Separate scanned/bought/tried/review activity; purchases have editable local-calendar dates and no stores/prices. Review input points to formulation/input version; one current per user/product plus revisions, with merge collisions resolved explicitly.
10. Ask Shufia starts a registered read-only cited interaction with selected product/comparison references. Relevant authorized profile/scans/ratings/purchases are contextual inputs. Extra context/quota accounting still needs R06.
11. Staff invitations and independent capabilities; 2FA and recovery codes; a different authorized reviewer publishes changes. No bootstrap staff identity is invented.

## Assessment semantics
General assessment, nutrition and personal compatibility remain separate. Withhold numerical scoring if inputs are insufficient or method is unapproved; do not manufacture a number. Use answered declarations with visible unchecked areas; no answered relevant declarations means compatibility unknown. Restriction conflicts cannot be overridden by ranking. Uncertain compatibility cannot support a personal-suitability winner.
Private corrected inputs remain versioned/private/provisional and do not overwrite shared reviewed facts. A1 numerical method and evidence validation remain R01.

## Delivery and notifications
HTTP/SSE is the recorded progress direction, with durable jobs authoritative. Reconnection resumes observation, not duplicate work; interrupted assistant text is visibly incomplete. Exact event/replay/authentication and cancellation semantics below are engineering proposals.
Separate master/photo/purchase/engagement controls. Pending-photo reminders 18:00/21:00 local; one grouped next-day 18:00 purchase follow-up with answer/dismissal suppression. Generic lock-screen previews. Engagement extension uses its own optional category/caps and suppressions; no campaign is enabled.

## Data and evaluation
Use synthetic profiles while real-data processing review remains incomplete. No private user profiles go to catalogue lookup providers. Hybrid AI direction does not approve external transfer of personal context. Catalogue recovery/ingestion is separate; collection remains paused without separate authorization.
Structured ratings first; public free-text/reputation and public structured visibility remain undecided. Evaluate barcode/local coverage, OCR by language, ranking versus baseline and citation/abstention quality. Numerical targets and spending depend on measurements; no paid commitment made.
Final submission remains 16 April 2027. No claim is made about what occurred at the past 4 December progress update.

## Next artifacts and limits
[Workflow states](workflow-states-v0.4.md), [logical data design](database-logical-design-v0.4.md), [HTTP/SSE contract design](http-sse-design-v0.4.md), [contract fragment notes](../../packages/contracts/README.md).
No SQL migrations or implementation management/hours plan is created in this design pass.
