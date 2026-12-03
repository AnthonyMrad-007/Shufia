> Source snapshot captured for the meeting pack on 3 December 2026. Original document: Shufia_Feature_Consistency_Review_v0.3_2026-12-01.md. Observed stored revision: 1. Historical statements about repository availability or research delivery must be read alongside the current preparation agenda. The A–G deferral governs every review recommendation.

# Shufia Feature Consistency Review
Version v0.3 | Review date 1 December 2026 | Team NK, AM and CS
Status: decision review; no requirements changed or approvals inferred.

## Decision status updated 3 December 2026
The user deferred every item and recommendation in Groups A–G to team decision. This review remains evidence of open questions; none is closed or adopted by subsequent architecture drafting. Previously approved requirements are preserved.

## Basis and interpretation
Reviewed the current decision register (Library revision 8), team meeting agenda (revision 3), submitted proposal, and the visible conversation approvals. This is a feature/design review, not an implementation, scientific-validity, legal-compliance or runtime-security audit.

Types: conflict = two rules may produce incompatible behavior; ambiguity = multiple plausible interpretations; gap = approved feature lacks an outcome/rule; drift = documents mix old and new status. Recommendations are not approvals. Items already deferred to AM/team remain deferred.

## Group A Assessment and trust boundaries — decide first
| ID | Finding and trigger | Recommended resolution or decision |
| --- | --- | --- |
| A1 | Score exists, but meaning/scale/weights/category methods are undefined (D06). Nutrition remains separate, yet whether it contributes to the overall food score is unknown. | AM/team: approve a scoring-method specification, including what contributes and what the number does not claim. |
| A2 | A provisional or incomplete product can be assessed/rated (D05), while a numerical score is required. No eligibility threshold distinguishes partial information from sufficient information. | Permit assessment and purchase history without always issuing a number. Define minimum score inputs; show insufficient information below that threshold. |
| A3 | Unanswered allergies finish onboarding/conflict resolution (D25/D27), but recommendations and personal compatibility still need an outcome. | Keep general information available; show unknown compatibility. Never label an unanswered profile as allergy-free. Decide eligibility for recommendations with incomplete data. |
| A4 | AND-merging all preferences (D19) can accidentally turn soft likes into mandatory filters. Explicit conflicts already cannot be overridden by ML. | Separate hard restrictions from soft ranking preferences; apply AND to hard conditions. Define handling of incompatible soft choices. ML detail remains with AM. |
| A5 | A user's private text correction (D32) can change ingredient inputs while the approved general score is shared in meaning (D06). A changed label may represent a different formulation, not just a barcode misread. | Preserve original and corrected input versions and their provenance. Clearly scope any provisional assessment to that private input; do not silently replace the shared formulation or score. |
| A6 | General score and personal conflicts intentionally differ; exact conflict/uncertainty labels and same-group comparison winner rules remain undefined. | Retain approved prominent warnings. Define whether blocked or uncertain personal compatibility prevents a product being called the better choice despite a higher general score. |

## Group B Capture, queue and processing — decide next
| ID | Finding and trigger | Recommended resolution or decision |
| --- | --- | --- |
| B1 | Automatic upload (D17), OCR text confirmation (proposal/D32), and automatic result generation have no complete event order. | Separate capture/upload from confirmation/assessment. Image may upload for OCR; uncertain essential text must be confirmed before it affects assessment. |
| B2 | Two photos can contain four products, but there is no rule linking multiple photos of one product, or separating front and ingredient labels for two products. | Model a photo separately from a product capture, with explicit associations. Let users associate additional label views; never infer ownership of adjacent ingredient text silently. |
| B3 | Show only the successful product (D31) does not specify whether it appears immediately or after the other product exhausts retries. Missing-data visibility concerns a different case: an identified but incomplete product. | Show completed success without waiting. Hide failed product cards as approved, but keep incomplete fields visible within successful product cards. Confirm first-success timing. |
| B4 | Three retries is recorded as one attempt plus three retries (D33), but that interpretation was not explicitly confirmed. Retry unit, timeout and manual-retry budget are open. | Confirm four total attempts. One coordinated transient-failure budget per product operation; no multiplying retries across mobile/API/workers. Set bounded delays/timeouts later. |
| B5 | Two-photo capacity and 24-hour expiry do not define when a slot is freed, whether expiry can interrupt upload, or what happens to server-accepted work. | Define capture/upload/accepted/expired states. Proposed boundary: slot freed after confirmed server acceptance; expired pending photos cannot start upload; accepted work has a separate lifecycle. |
| B6 | Full queue, more than two visible products, unreadable photo, cancellation and background/resume outcomes are not specified. Automatic background timing cannot be treated as a guaranteed exact delivery time. | Reject a third queued photo with a clear action; let users select at most two products or retake. Specify discard/cancel/resume and allowed-connection checks. These defaults need approval. |

## Group C Guests, onboarding and identity
| ID | Finding and trigger | Recommended resolution or decision |
| --- | --- | --- |
| C1 | Guests now synchronize history, purchases, preferences and recommendations (D10), much more than the original limited preview. Guest quotas, rating submission and mandatory onboarding scope are unclear. | Approve a guest-versus-registered capability matrix. Registered-only chatbot is already settled; do not reopen it. Decide whether other limits are quantitative or functional. |
| C2 | AND import does not define allergy conflict precisely. Peanut allergy plus milk allergy is additive, not contradictory; a none-declared value versus a listed allergy is different. | Merge distinct allergy declarations additively; prompt on genuinely contradictory declarations. Define normalization, deduplication and domain-specific unanswered states. |
| C3 | Optional import plus mandatory conflict gate (D19/D27) leaves unclear whether declining import avoids conflict detection, and whether an interrupted merge changes the account partially. | Define the point at which import is committed. Once a conflict is raised, retain the approved gate until declare/remove/unanswered is chosen; make interrupted resolution resumable. |
| C4 | Random guest ID alone cannot establish ownership for sync/import. Reinstall, sign-out, shared devices, imported-guest retirement and duplicate migrations are open. | Use protected guest credentials and proof of both principals for import. Team decides recovery/retention. Do not create identity recovery by guessing or entering a guest ID. |
| C5 | Google, Apple and email/password can lead to multiple consumer accounts; staff/consumer accounts intentionally remain independent even with the same email. Cross-device profile changes can race. | Explicit consumer-account linking after proof of ownership, separate staff identity namespace, and profile revision/conflict handling. Never auto-link staff privileges by email. |

## Group D Discovery, purchases, ratings and assistant
| ID | Finding and trigger | Recommended resolution or decision |
| --- | --- | --- |
| D1 | Same functional comparison group is settled, but exact taxonomy, number of slots, selection replacement and persistence are not. Up to four captures does not imply a four-product comparison. | Propose two comparison slots, independently populated, and a catalogue comparison-group field. Decide persistence and treatment of missing group/fields; do not silently compare unrelated products. |
| D2 | Old scans and current personalization after profile/formulation/evidence changes are deferred (D29). The proposed enforcement section nonetheless says recompute/invalidate results. | Keep invalidation of misleading current results separate from the unresolved history UI. Team decides dated snapshots versus current reassessment presentation. |
| D3 | One current review per user/product (D37) can span changed formulations, while repeat purchases are separate and provisional products can later become shared products. | Specify what formulation a rating describes, how edits work and what happens when provisional identities merge. Never combine two distinct purchase events merely because product IDs merge. |
| D4 | Purchase records require dates but defaults/timezone/edit behavior are unset. Bought, tried and rated are separate, but the exact links between scan, purchase and review are not. | Use an editable calendar date. Approve a relationship/state matrix and criteria per product group; a review need not imply purchase. No stores/prices are added. |
| D5 | Ask Shufia is approved, but guest handling at that action, multi-product bounds, cited context, rolling quota units/accounting and response interruption are open. Purchase history was in early assistant scope; latest automatic context explicitly names profile/scans/ratings. | Registered gate; scoped cited retrieval; define whether purchase history is included. Decide quota and interruption rules before budgeting inference. Keep read-only behavior and existing automatic context approval. |

## Group E Notifications and user control
| ID | Finding and trigger | Recommended resolution or decision |
| --- | --- | --- |
| E1 | 18:00/21:00 capture reminders are approved, while timezone, per-photo versus queue-level counting, permission denial and removal after upload are only proposed. | Queue-level reminders in device-local time, only with unexpired pending photos and notification permission. Confirm this aggregation/default. |
| E2 | One purchase reminder (D20) has no defined unit: per scan, product, purchase attempt or account. Duplicate scans could cause repeated notifications. Time remains open. | Define an unanswered purchase decision as the trigger, deduplicate/group reminders, suppress after answer/dismissal; team chooses timing. Keep the approved disable setting. |
| E3 | Capture reminders and purchase reminders serve different purposes. Disabling one versus all notifications and deferred profile expiry can be confused. | Separate controls and notification categories. Photo expiry affects pending images, not completed history or purchase records. |

## Group F Staff, analytics and networking
| ID | Finding and trigger | Recommended resolution or decision |
| --- | --- | --- |
| F1 | Permission families are approved (D30), but provisioning, account administration, 2FA/recovery and publication approval rules remain open. Separate package alone cannot enforce isolation on the shared server. | Permission matrix and independent staff sessions checked server-side; define who grants/revokes roles. Two-person publication/self-approval stays a team decision. |
| F2 | Original aggregate analytics, geographic clusters and acquisition-channel collection are not fully represented in latest onboarding. Market share cannot be derived from Shufia usage alone without a market denominator. | Define required aggregate outputs, optional onboarding questions, geographic granularity and suppression rules. Name internal adoption/distribution metrics accurately unless an external denominator exists. |
| F3 | Original long-lived-connection requirement is not reconciled in the approved register with durable jobs, reconnect and chatbot delivery. Transport is not settled. | Decide streaming scope and reconnect/cancellation behavior; keep durable job state authoritative. Select transport after those behaviors are defined. |

## Group G Explicit team/research holds and document drift
| ID | Finding and trigger | Recommended resolution or decision |
| --- | --- | --- |
| G1 | Lebanon/Middle East, possible 16+ access, hybrid external AI, guest data and automatic personal-context retrieval depend on unresolved country/privacy/consent choices. Chatbot invocation alone is not a completed legal review. | Keep the existing team research agenda; choose actual launch countries and age/data rules. Do not treat regional rollout or 16+ eligibility as approved. No legal determination is made by this review. |
| G2 | All food/non-medical cosmetics is broad; demonstration catalogue is bounded. Edge categories and Arabic UI/OCR are deferred; English UI does not establish support for Arabic/French labels. | Distinguish app category scope, supported label languages and guaranteed demo coverage. AM confirms source/model feasibility; team decides edge categories. |
| G3 | Community reputation is an original goal, but review visibility, public text, moderation and permission to use private feedback in aggregates are deferred. AM research, scoring, recommendation evaluation, budgets and measurable acceptance remain open. | Do not promise public reputation or measured AI quality as already designed. Close these explicit holds through the agenda, including acceptance criteria and dataset provenance. |
| G4 | Register heading Approved decisions includes proposed/deferred D14/D15/D28/D29/D40. D12 calls upload behavior proposed despite D17 approval; D16 leaves comparison-group principle open despite D18; D11 says permissions pending despite D30. Proposal still calls PostgreSQL provisional. Strict open-source/commercial redistribution intent is stronger than proposal wording prioritize open source. | Normalize per-decision status and add supersession references. Treat PostgreSQL approval as authorized evolution, not a conflict. Preserve strict technology license requirements pending exact-component checks. No requirement/status is silently changed by this review. |

## Confirmed decisions that are not defects
Android supersedes the earlier iOS requirement. Shufia is the confirmed name. Two queued photos supersede three scans. Guest server sync supersedes the local-only proposal. General score and personal compatibility intentionally differ. Tried without bought is allowed. The admin app shares a server but has independent identities/permissions. Guest chatbot access is intentionally absent. A 24-hour pending-photo expiry does not decide every data retention period.

## Recommended decision sequence
Resolve Group A semantics first, then Group B lifecycle, Group C ownership/import, Group D relationships, Group E notifications and Group F access/network behaviors. Preserve Group G team/research holds. Start by answering A2–A6 and mark A1 AM/team. Accepted resolutions should update requirements, screen states, entities and APIs together.

## Sources
- Shufia_Decision_Register_v0.3_2026-12-01.md, current Library revision 8, decisions D01–D40 and proposed sections.
- Shufia_Team_Meeting_Agenda_v0.3_2026-12-01.md, current Library revision 3.
- Shufia_Senior_Study_Proposal.docx, submitted proposal.
- Visible conversation for original aggregate analytics and long-lived connection intent.
