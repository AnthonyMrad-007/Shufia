# AM responses to the v0.3 decision worksheet

Source: Anthony's answers in the Shufia planning conversation, 3–4 December 2026.
Status: AM's confirmed responses; not a claim of agreement by NK/CS or completed scientific/legal validation. The original worksheet and source snapshots remain unchanged. All 32 worksheet items A1–G4 now have AM responses. This records dispositions, including explicit research/implementation holds; it does not mean every detail is resolved.

## A1 Assessment objective
AM wants a more accurate, relevant and intelligent evidence-based product assessment, considering ingredient-related concerns and food nutrition (for example sugar and fat), with allergy concerns addressed through personal compatibility. The comparison with Yuka expresses a product ambition, not a verified description of Yuka or evidence that Shufia performs better.

This does not approve a scoring formula, numerical scale, weighting, evidence hierarchy, nutrition contribution, ingredient hazard/exposure methodology or medical claims. Those require a separate method specification and validation. Keep general assessment, nutrition and personal compatibility distinguishable; do not count an allergen as a universal downside or infer actual product risk solely from an ingredient hazard label. The exact contribution of nutrition to any overall number remains unresolved.

Disposition: objective confirmed by AM; scoring methodology remains a research/team dependency.

## A2 Missing inputs
AM accepts withholding a numerical score when required inputs are missing. Show available information and an explicit insufficient-information-to-score state. The exact input threshold depends on the A1 method and is not yet approved. Lack of a score does not prevent viewing or recording a product.

## A3 Partial declarations
Evaluate compatibility against completed declarations without requiring every field to be filled. Present the result as partial compatibility/checks against supplied information and identify unanswered or unchecked areas. Unanswered is distinct from explicitly none declared. If no relevant declarations are answered, show compatibility unknown. General information/browsing remain available. Recommendations may use answered fields but must disclose unchecked areas and must not imply overall suitability or allergy-free status. Product-data uncertainty remains visible even when the profile is complete. No numeric compatibility formula is approved by this answer.

Disposition: AM authorizes this interpretation of his request to use filled fields alongside the suggested uncertainty disclosure.

## A4 Restrictions and preferences
AM accepts allergies and explicit restrictions as mandatory eligibility conditions, with likes/preferences affecting ranking. Ranking must not override a declared restriction. Missing/uncertain product evidence must not be treated as proof of compatibility; the detailed handling of uncertainty must remain consistent with A3/A6.

## A5 Private corrections
AM accepts preserving original/corrected input versions and provenance. An assessment based on a private correction stays private and provisional until reviewed. Private edits cannot silently overwrite shared formulation facts or shared scores.

## A6 General score versus suitability
AM accepts that a higher general score cannot justify calling a product better for the user when personal restrictions conflict or compatibility is uncertain. Explain the general score separately and preserve prominent conflicts/uncertainty; do not claim personal suitability.

## Sprint implications
Implementation can model missing/partial/unknown states, hard versus soft preferences, and private correction provenance. Numerical scoring and evidence-based conclusions remain blocked on the unapproved methodology. This record supports bounded sprint planning from accepted decisions; unresolved methodology remains a dependency.

## Group B — capture and processing

Confirmed by AM on 4 December 2026: accept B1–B6 suggestions, with the clarified barcode-versus-photo distinction.

### Barcode fast path and photo queue boundary
Ordinary barcode scans perform a catalogue lookup and display available results without uploading a photo or running OCR. Immediate display is an interaction goal, not a guarantee of network latency or provider availability. The two-photo pending queue and 24-hour expiry do not limit barcode scans.

Label photos are for unknown/missing products, incomplete information, or reporting label differences. They may await permitted connectivity, OCR and confirmation. Failed/missing barcode lookup shows its state and offers retry, manual entry or label capture rather than promising a complete result.

### B1 Event order
On allowed connectivity, upload the label photo, extract text, confirm uncertain essential text, then assess using confirmed inputs. Reliable barcode matches can display catalogue results immediately. Preserve automatic-upload settings, including mobile-data defaults.

### B2 Photo/product association
Support explicit associations between a product and additional front/back/ingredient photos. For two products in one photo, associate each label region explicitly; never silently assume adjacent ingredient text belongs to a product.

### B3 Partial success
Display the successful result immediately without waiting for the other operation. Hide failed product cards and provide a brief failure notice with retry. Missing fields remain visible in successful but incomplete records.

### B4 Retry semantics
Initial attempt plus three retries means four total automatic attempts for temporary failures only, coordinated per product operation across mobile/API/workers rather than multiplied at every layer. Exact timeout/backoff values remain engineering decisions. Manual retry limits and precise time budgets are not established by this answer.

### B5 Queue handoff and expiry
Free a pending-photo slot after confirmed server acceptance. The 24-hour expiry applies to photos awaiting upload; accepted server jobs have a separate lifecycle. Exact expiry-during-transfer behavior and accepted-job retention remain to specify; acceptance is not processing success.

### B6 Failure and resume
Block a third pending photo with options to discard or upload existing ones. Select at most two products per photo. Request a retake when unreadable. Preserve pending work across restart, subject to expiry. Cancellation must not erase completed results. Detailed cancellation behavior for already-accepted server jobs remains to specify.

## Remaining questions
B4/B5/B6 engineering/lifecycle details identified above remain open rather than silently assigned defaults. Preserve the original worksheet as the complete traceability list.

## Group C — guests, accounts and merging

Confirmed by AM on 4 December 2026: accept C1–C5 suggestions below. These are AM responses, not assumed NK/CS agreement.

### C1 Guest capabilities
Guests may browse, scan, declare preferences, retain synchronized history/purchases and receive recommendations. Registration is required for submitting ratings/reviews and using the chatbot. Guests receive the same declaration/unknown-state onboarding. Apply configurable abuse controls; numerical quotas remain undecided.

### C2 Declaration conflicts
Combine distinct allergy declarations additively; peanut plus milk means both. Normalize/deduplicate equivalent names. An explicit none-declared value versus a listed allergy requires explicit resolution. Unanswered must never silently clear an existing allergy.

### C3 Import commitment and interruption
Guest import is optional: preview and confirm it, resolve conflicts, then commit atomically. Interrupted work resumes without partial committed changes or duplicates. Once an allergy conflict is raised, the access gate remains until explicit resolution, consistent with the approved declare/remove/unanswered choices. Detailed staging and transaction boundaries are implementation work.

### C4 Guest ownership and recovery
Use protected device-held guest credentials, not a guessable guest ID. Require proof of both guest and account ownership for import. Warn that unregistered access may be lost after uninstall or device loss. Retire imported guest credentials after successful migration. Signing out must not expose the previous user's data. This does not approve a particular guest retention period or promise accountless recovery.

### C5 Linking and concurrent edits
Link consumer sign-in methods only after proof of ownership; never merge accounts solely because email addresses match. Staff identities and privileges remain independent. Detect conflicting profile revisions across devices instead of silently overwriting allergy declarations.

Open details: numerical guest quotas, retention and implementation details not specified above remain open.

## Group D — comparisons, history, reviews and chatbot

Confirmed by AM on 4 December 2026: accept D1–D5 suggestions below. These responses do not imply NK/CS agreement or completion of evidence/privacy review.

### D1 Comparison structure
Use two products serving the same purpose. Preserve selections across navigation/restarts until replaced or cleared, respecting user/session isolation. If comparison grouping is unknown, show basic facts without declaring a winner. Personal suitability remains subject to A3/A6 and numerical assessment to A1/A2.

### D2 Historical and current results
Preserve the dated result originally shown. On reopening, flag relevant profile, formulation or evidence changes and offer a current reassessment. Clearly distinguish historical/current results; historical compatibility must not be presented as current.

### D3 Reviews and formulation changes
Associate reviews with the formulation/version reviewed. Keep one editable current review per user/product and retain revision history. If merged product identities create two reviews from one user, ask which becomes current. Preserve distinct purchase events. This answer does not settle public review visibility/moderation or override retention/deletion requirements.

### D4 Activity relationships
Scanning, purchasing, trying and reviewing are separate actions. Purchase is not required to mark tried or submit a rating. Purchases have an editable calendar date defaulting to today in the user's timezone. Ratings use category-specific criteria, whose exact lists remain to define. Do not add store or price fields.

### D5 Chatbot scope and operation
Registered users only; read-only responses grounded in cited sources. Retrieve relevant profile, scans, ratings and purchase history with clear disclosure and controls. Ask Shufia includes the current product or two-product comparison; additional context is explicitly selected. Apply a configurable rolling allowance. Exact limits, window and accounting units remain dependent on measured costs. Preserve partial interrupted responses, visibly incomplete, and avoid duplicate quota charges for retries of the same logical request. Exact accounting/refund semantics remain to specify. This does not authorize external disclosure of personal data or select an AI provider; source rights and privacy controls still apply.

Open details: Continue to identify unresolved implementation and research details explicitly rather than inventing values.

## Group E — notifications

Confirmed by AM on 4 December 2026: accept E1–E3 suggestions, and request an evidence-informed engagement notification system that encourages useful return visits.

### E1 Pending photos
Queue-level reminders at 18:00 and 21:00 device-local time, only while unexpired photos await upload and notification permission is granted. Suppress after upload/discard/expiry. Denied notification permission leaves the queue available in-app and does not block scanning. This is not a reminder for ordinary barcode scans.

### E2 Purchase follow-up
For a successfully viewed product with an unanswered purchase question, send one reminder the next day at 18:00 local time. Group multiple products into one notification. Repeated scans do not create duplicates. Suppress after an answer or explicit dismissal. Reminder dismissal is not evidence that a purchase occurred or did not occur. Exact suppression identity over future formulations/repeated purchase opportunities remains to specify.

### E3 Controls and previews
Independent pending-photo and purchase-reminder switches plus a master notification switch. Turning reminders off does not delete records or alter expiry. Lock-screen previews omit product names and health details by default.

### Engagement extension
AM authorizes design work on an evidence-informed return-use system. See notification-engagement-proposal-v0.3.md. AM subsequently accepted the engagement proposal on 4 December 2026: its additional toggle, useful-event triggers, initial frequency limits, suppression rules and evaluation direction are accepted by AM. This is not assumed NK/CS agreement or approval of unselected providers, exact experiment sizing or new privacy data flows. No notifications or scheduled campaigns have been implemented/enabled by these documents.

Open details: explicitly unresolved methodology/engineering/research details.

## Engagement proposal acceptance
AM explicitly accepted notification-engagement-proposal-v0.3.md on 4 December 2026. Initial delivery defaults are testable product choices, not proven optimal settings. Implementation, privacy/measurement review and team alignment remain outstanding; no campaign has been enabled. All groups now have AM responses; see G1–G4 below.

## Group F — staff, analytics and live progress

Confirmed by AM on 4 December 2026: accept F1–F3 suggestions below. NK/CS agreement is not assumed.

### F1 Staff and publication
Designated staff administrators invite staff and grant/revoke separate permission families. Require staff 2FA and recovery codes. Editors submit changes; a different authorized reviewer approves publication. Evidence approval has its own permission. Audit access changes and publication decisions. Initial administrator identities, bootstrap procedure, recovery-code lifecycle and lost-2FA recovery remain to specify; no administrator is assigned by this answer.

### F2 Aggregate analytics
Track aggregate active users, scan successes/misses, product completeness, comparisons and feature use. Acquisition source and broad location are optional; no precise GPS by default. Suppress small geographic groups. Name these Shufia usage metrics, not market share. Exact metric definitions, location granularity, suppression threshold and retention remain to define. This does not approve a telemetry vendor or claim anonymous aggregates cannot be reidentified.

### F3 Transport and job state
Show processing stages for uploaded labels and stream chatbot replies. Ordinary barcode lookup uses normal request/response. Server-side durable job state is authoritative; reconnect resumes status without duplicate work. Support cancellation where feasible and clearly label partial replies. HTTP plus server-sent events is the accepted initial direction; add WebSockets only if demonstrated requirements justify a recorded change. Exact event/replay/authentication contracts and cancellation effects remain implementation work consistent with B/D.

Open details: explicitly unresolved research, engineering and operational items; see the final handoff.

## Group G — launch scope, evaluation and authority

Confirmed by AM on 4 December 2026: accept G1–G4 suggestions below. This records AM's approval, not presumed NK/CS agreement or completed legal/scientific review.

### G1 Launch and privacy
Target Lebanon first; defer other countries. Adopt 18+ as the initial proposed launch eligibility, conditional on legal review. Personal-data retention, consent, hosting and external AI transfers remain pre-release review items. Development can use synthetic profiles meanwhile. This is not a legal conclusion, approval of real sensitive-profile processing, or a guarantee that age restrictions alone establish compliance.

### G2 Scope and languages
Packaged food and non-medical cosmetics/personal care are in scope. Supplements and medicines are excluded; uncertain medical/borderline categories require review rather than forced classification. English UI is accepted. English/Arabic/French label reading are capability targets requiring separate accuracy tests, not already verified capabilities. Select a verified Lebanese test set across categories; do not promise complete local coverage. Catalogue scale does not establish reviewed or independently local records.

### G3 Community, evaluation and budgets
Start with registered users' structured ratings. Defer public free-text reviews and reputation features until moderation is designed. Evaluate OCR, barcode coverage, recommendations against a baseline and chatbot grounding. Set numerical acceptance targets and spending limits after initial measurements. No paid commitments without an approved budget. Exact rating criteria, review visibility, moderation and measurement details remain to specify; deferring public text does not automatically approve public structured-review display.

### G4 Authority, supersession and stack
Keep a versioned decision register distinguishing AM's accepted choices, explicit team agreement, proposals and research holds. Link superseded decisions. Use the accepted stack and check each dependency's license. NK/N9o-Codes may plan work from settled decisions; unresolved scoring/privacy details remain explicit dependencies. Prior planning snapshots preserve historical status; this AM response record updates AM's dispositions without claiming NK/CS approval or silently rewriting source documents.

## Completion and handoff
All 32 IDs have AM responses: A1–A6, B1–B6, C1–C5, D1–D5, E1–E3, F1–F3, G1–G4. The engagement extension is separately accepted by AM. A1's exact scoring method and the operational/research values explicitly deferred throughout remain open.

See [sprint handoff](am-sprint-handoff-v0.3.md) for planning boundaries and next outputs. No production deployment, new upstream collection, staff provisioning or paid commitment is authorized by this documentation update.
