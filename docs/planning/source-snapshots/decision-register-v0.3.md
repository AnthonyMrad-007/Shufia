> Source snapshot captured for the meeting pack on 3 December 2026. Original document: Shufia_Decision_Register_v0.3_2026-12-01.md. Observed stored revision: 9. Historical statements about repository availability or research delivery must be read alongside the current preparation agenda. The A–G deferral governs every review recommendation.

# Project Design Decision Register
Version v0.3 | Recorded 1 December 2026 | Team NK, AM and CS

## Authority and status
The user declares the submitted Shufia Senior Study Proposal final. This register records subsequent answers; it does not alter the submitted document or claim advisor sign-off. No development has started. Advisor has requested no changes so far. Repository pending. Final submission remains 16 April 2027.

## Review deferral recorded 3 December 2026
All 32 feature-consistency review items in Groups A–G are deferred to team decision. No recommendation in that review is approved by default. Previously approved feature requirements remain approved; unresolved interpretations and recommendations remain open. Architecture may proceed only with explicit policy seams and dependent items marked provisional.
The proposed Architecture Blueprint dated 3 December 2026 refines component boundaries without closing A–G or superseding team-deferred choices.

## Approved decisions
D01 Android is the required consumer platform, following the submitted proposal. Prior Android-plus-iOS requirement is superseded. Official names are Shufia and Shufia Admin.
D02 Flutter/Dart mobile client and Express/Node.js API. PostgreSQL authoritative database. Modular backend with separate background workers. Database-backed durable jobs initially. Separate Redis caching and rate-limiter instances. Python ML workers if selected tools require them.
D03 Scope includes food-related products and non-prescription, non-medical cosmetics/personal care, including deodorant, shampoo and perfume. Demonstration coverage remains bounded and curated; broad category scope is not a claim of exhaustive catalogue coverage. Edge categories require definition.
D04 One scan feature supports barcode and direct-label reading when barcode is unavailable. A label-difference report button supports detection/correction of barcode mismatch or label discrepancy.
D05 Unknown items can be saved privately as provisional items, assessed with uncertainty, recorded as purchases and rated. Shared publication requires review; user confirmation does not establish scientific verification.
D06 A general overall numerical product score is required, separate from personal compatibility, with highlighted high-importance findings. Compatibility, ingredient evidence, nutrition and preference matching remain distinct. Formula, scale, category methods and missing-data rules remain unresolved.
D07 Recommendation-ranking ML and grounded chatbot remain proposal commitments. Detailed evidence governance, API/provider selection, data rights/models and recommendation design await AM research. AM is researching public APIs, contracts, data models and commercial-use licenses; no findings delivered yet.
D08 Hybrid AI deployment selected. Exact local/external processing split and permitted outbound data remain unresolved.
D09 Persistent consumer sessions required. Approximately weekly reauthentication suggested, exact lifetime pending. Google, Apple and verified email/password fallback approved. Account-linking behavior and provider-specific implementation pending.
D10 Guests can view scan history, self-reported purchases, preferences and a recommended-products tab. Their profile is synchronized to server records under a randomized identifier without requiring a registered identity. Import into a registered profile is available upon registration. This supersedes the local-only proposal. Linked guest activity is technically pseudonymous, not guaranteed anonymous. Retention, recovery, quotas and detailed import behavior remain pending.
D11 Shufia Admin is a distinct mobile package operating on the same server as Shufia. The same email may have independent consumer and staff accounts; staff identity and authorization are separately handled and require 2FA. Consumer authentication must not grant staff access. Detailed provisioning, assurance, permissions and admin platform remain pending.
D12 The offline queue holds at most TWO PHOTOS, with up to TWO PRODUCT CAPTURES per photo: up to four product captures across two photos. This supersedes the earlier three-scan limit. Each queued photo expires 24 hours after capture. Reminders are requested at 18:00 and 21:00 within that retention window. Scheduling defaults and upload behavior below remain design proposals.
D13 Hosting, budget and resource capacity remain TBD. English core and optional Arabic unchanged. ML participation-policy UX remains deferred.

D14 Initial market: Lebanon and the Middle East. Access for ages 16–17 is a feasibility question, not approved launch eligibility; country-specific privacy/consent review pending. Supporting age/purpose policy and conditional guardian workflows need not change the core technology stack. No blanket regional permission is claimed.
D15 Product-scope edge cases (including supplements, infant products, alcohol and pet food) are explicitly deferred.
D16 Comparison supports two products captured in the same photo when comparable by category, and comparison slots that retain one selection while the consumer browses or scans another. Proposed first interaction: two slots. Exact comparison groups and incomplete-data behavior pending.
D17 Upload settings are user-configurable. By default, pending photos upload automatically once an allowed connection is available; mobile-data upload is disabled unless enabled by the user. Automatic/manual control belongs in settings. Expiry remains 24 hours from capture; connectivity changes do not extend it. Background timing remains subject to device execution opportunities.
D18 Comparison requires the same functional product group, such as shampoo versus shampoo. Broad cosmetic-category membership alone is insufficient. Exact catalogue comparison-group taxonomy will be mapped when provider models are known; missing grouping does not authorize an arbitrary comparison.

D19 Guest history import is available during registration and when signing into an existing consumer account. Preference constraints merge using AND logic; contradictory allergy declarations require an explicit user prompt. Detailed conflict-resolution behavior and hard-versus-soft preference semantics remain to be specified.
D20 Purchase feedback includes one later reminder for unanswered purchase status, with a setting to disable purchase reminders. Timing is not locked; next-day 18:00 was proposed but the user confirmed only one reminder and a disable control. Purchase and use are distinct under D38.
D21 Review visibility and any associated moderation/publication workflows are deferred to the team meeting.
D22 Chatbot access requires a registered consumer account. It is read-only and supports deeper analysis of multiple products using authorized context and reviewed evidence. A rolling-window token or usage allowance is required; unit, window, allowance and cost controls remain unresolved.
D23 Data retention, guest recovery/lifecycle and related policies are deferred to the team after GDPR and applicable-jurisdiction research. No proposed 30/90-day default is approved. This does not remove the separately approved 24-hour pending-photo queue expiry.
D24 Exact consumer session renewal and reauthentication policy is deferred to the team meeting.

D25 Onboarding is mandatory, short and explicit. Each required declaration step distinguishes declared entries, none declared (explicit button), and explicitly left unanswered. Skipping or an empty list must never imply none declared. Detailed screen ordering and required fields remain to be specified.
D26 Registered-user chatbot automatically retrieves relevant authorized profile, scan and rating context when used, without a separate per-conversation context-selection step. The user intends chatbot use to authorize contextual recommendations. Record this product behavior separately from the legal basis/disclosure/consent language still awaiting team privacy research. It does not authorize unrelated model training, unrestricted third-party disclosure or retrieval across users.
D27 An unresolved allergy conflict blocks normal consumer application access until the user explicitly chooses to declare the allergy, remove the declaration, or leave it unanswered. Leaving unanswered resolves the conflict workflow but keeps allergy information unknown; it must not be interpreted as no allergy or a verified absence of conflict. Canceling the prompt leaves the access gate active. This supersedes the suggestion to permit normal app use with a pending profile conflict.

D28 Main navigation remains a PROPOSAL for team discussion: For You, Scan, History, Assistant and Profile; proposed History subdivisions are scans, purchases and feedback. Guest Assistant account-required presentation is part of the proposal, not final navigation approval.
D29 Behavior of old scans/assessments after profile changes is deferred to the team. Proposed current reassessment plus dated original snapshot is not approved. This does not authorize serving stale personalized results as current.
D30 Separate staff permissions for catalogue editing, scientific evidence approval, aggregate analytics and staff-account administration are approved. A staff member may hold multiple permissions; none automatically grants access to private consumer histories. Exact role bundles, provisioning and approval separation rules remain to be defined.

D31 For a two-product photo where only one product is successfully processed, show only the successful product result. Do not force a correction prompt or comparison for the unsuccessful product. Internally preserve correct per-product result association and never invent the second result.
D32 Users may manually correct highlighted uncertain ingredient text. Corrections remain private until reviewed for shared catalogue publication; user edits do not become verified shared facts.
D33 For a new scan that fails because of a temporary service error, perform three automatic retries before showing the Sorry message. Working interpretation: one initial attempt plus three retries, four attempts total. Offer a manual Try again action after automatic retries are exhausted. Historical-result presentation remains deferred; previously approved upload permissions and pending-photo expiry remain unchanged.

D34 Catalogue search by product name, brand and category is approved. Search results can open product detail or supply a comparison selection.
D35 Product-detail information order approved: identity/image; prominent personal conflicts and high-importance findings; general score with separate personal compatibility; ingredients and applicable nutrition; evidence/sources/completeness; comparison, purchase and feedback actions. Exact visual styling remains separate.
D36 Repeat purchases create separate events with a purchase date. Store and price details are excluded from the core purchase record. Date is a calendar date, not a fabricated transaction timestamp; date-entry defaults remain unspecified.
D37 Category-specific experience ratings use a 1–5 scale. One current review per consumer/product can be updated, independent of repeat purchase events; formulation changes remain identifiable. Private guest feedback behavior and historical review retention require later policy detail. Scientific score remains separate.
D38 Users may rate products they tried without purchasing, such as gifts/samples. Purchase status and use status are separate; experience feedback does not assert a verified purchase.
D39 Ask Shufia is the approved action label on product and comparison screens. It starts/opens the read-only registered-user assistant with the relevant product selection automatically attached; normal account-access and quota checks still apply. Existing general Assistant access is retained.
D40 Two-person approval and self-approval rules for shared catalogue, scientific evidence and scoring-rule publication are deferred to the team. Existing separate staff permission capabilities are approved; no approval-separation workflow is yet locked.

## Proposed retry implementation constraints
- Apply automatic retry to transient failures only. Invalid input, authorization failure and confirmed product no-match need their own outcomes rather than blind repetition.
- One coordinated retry budget prevents mobile, API and workers from independently multiplying attempts. Use bounded backoff/timeouts and observe provider throttling/retry guidance; exact delay values remain to be specified.
- Preserve the originating operation/idempotency identity so retries do not duplicate durable scans, purchases or final results. Retry billing and partial external work still need provider-specific treatment.
- Cancel or stop when user/account authorization no longer permits work. Do not extend the approved 24-hour pending-photo expiry.
- Show a processing state during retries; show the final apology only after the retry budget is exhausted. These are design requirements, not implemented or tested behavior.

## Proposed access-gate and context enforcement
- Maintain separate onboarding/conflict workflow status and per-domain declaration status. An explicitly unanswered declaration can finish the workflow without claiming complete allergy information.
- Persist the authoritative conflict resolution and new profile version atomically. Resume normal access only after the server confirms the conflict is resolved; UI hiding alone is insufficient. Recompute/invalidate affected personalized results against the new profile.
- Keep the necessary conflict-resolution, account help, legal information and sign-out functions available while normal app features are gated. Exact route allowlist and migration staging/rollback are design details pending the security pass.
- Server-scoped chatbot retrieval uses only the authenticated consumer's authorized data and reviewed sources. Select relevant context rather than transmitting all history by default. The model cannot resolve profile conflicts, change declarations or grant itself access.
- Historical or pending imports do not override the conflict gate. An interrupted resolution resumes at the gate after reconnect.

## Proposed guest security and import behavior
These are architecture recommendations pending detailed security and lifecycle design.
- Server-generated unpredictable guest identifier plus a separate protected guest session credential. Knowing the identifier alone must not grant access. Authorize every history, preference, purchase, recommendation and import operation to its owning principal.
- Guest and registered consumer principals are separate from staff identities. The server may share infrastructure without sharing privileges.
- Registration import requires both a valid guest session and authenticated registered account, plus explicit import selection. Use an idempotent transaction and a durable migration record; reject replay to a different account. Combine constraints as AND conditions, not as an intersection that drops restrictions. Prompt on contradictory allergy declarations; do not silently remove a declared allergy. Other conflict handling needs definition. Preserve separately identifiable repeat purchases.
- After successful import, retire or revoke the imported guest principal and remove duplicate guest records according to the approved retention policy. Do not import by email match or a user-supplied guest ID alone.

## Proposed queue and comparison behavior
These defaults distinguish implementation proposals from approved product requirements.
- A photo has one or two separately identified product regions. The user confirms the regions/identities; extraction and results stay attached to their respective product. More than two products requires explicit selection rather than silently assigning labels.
- Queue capacity counts photos, not crops or products. Each photo has its own captured_at and expires_at. Reopening or retrying does not extend expiry. Expired pending photos cannot start upload. Work accepted by the server before expiry follows its separate processing/cancellation lifecycle; uploaded-image retention is a separate policy.
- Suggest encrypted local queue storage. Suggest reminders at the next device-local 18:00 and 21:00 occurrences while unexpired captures remain, at most one queue-level reminder at each time per day. Suppress after upload/deletion/expiry; notification permission required. Delivery time is best-effort. Handle timezone changes and restart reconciliation.
- Deleting expired pending photos does not delete previously completed scan or purchase history. Physical cleanup runs when app/platform execution permits; expired material is immediately ineligible for upload when checked.
- Keep comparison selection while navigating within the app. Cross-restart persistence is pending. Compare matching-use categories; do not force an overall winner across unrelated categories or missing information. Numerical scoring methods remain pending AM research.

## Next closure questions
Team agenda: age eligibility by launch country; weekly reauthentication rule; retention/recovery; review visibility; guest and registered quotas; purchase reminder details; scoring and AM research. Onboarding strictness, automatic chatbot profile/scan/rating context and mandatory explicit allergy-conflict resolution are now approved. Remaining elicitation: screen flows, live/historical assessment presentation and staff permissions. Deferred edge categories and AM-dependent research remain open. Upload defaults and same-purpose comparison eligibility are now approved. Do not invent evidence weights, API contracts, licensing clearance, measured performance, deployment capacity or model results while AM research is pending.

## Supersession
This register supersedes conflicting earlier proposals only where an approved decision above explicitly addresses them. Existing v0.3 OpenAPI and logical schema still require reconciliation for provisional products, admin separation and consumer sessions. No contract fixes or implementation validation are claimed.
