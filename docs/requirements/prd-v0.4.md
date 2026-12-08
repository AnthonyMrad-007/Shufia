# Product requirements and acceptance intent

Version v0.4 | Consolidated 8 December 2026 | Asia/Beirut | Design baseline; implementation pending

These requirement IDs consolidate the approved functional/NFR groups discussed with NK. They specify behavior and planned evidence, not passed tests or complete executable contracts. AM-only detail is attributed rather than promoted to joint approval. Exact scientific/API fields and numeric resource/performance values remain conditional.

Each acceptance cell is an obligation to verify. “Current,” “owned” and “authorized” mean checked against authoritative server state, not a client claim. See [decisions and rationale](../planning/decision-register-2026-12-08.md) and [source precedence](../planning/source-reconciliation-2026-12-08.md).
## ONB

| ID | Required behavior | Acceptance intent / boundary |
| --- | --- | --- |
| ONB01 | Support verified-email/password and Google/Apple sign-in without requiring provider users to create a Shufia password. | Verification/link workflows cannot mint normal authority before eligible completion. |
| ONB02 | Require explicit allergy/restriction answer states: declared, none declared or unanswered. | Skipping and explicit none remain distinguishable in UI/storage. |
| ONB03 | Resume incomplete onboarding and enforce its authoritative access gate. | Refreshing credentials cannot bypass an unfinished required setup. |
| ONB04 | Allow proof-bound pseudonymous guest synchronization and optional import to new/existing consumer account. | Public guest ID alone never proves ownership. |
| ONB05 | Preview selected import data, apply no-weakening AND rules and explicitly resolve allergy conflicts. | Declare/remove/unanswered resolves the gate; dismissing the dialog does not. |
| ONB06 | Commit selected private import changes and guest retirement atomically and idempotently in AppDB. | Response loss/replay cannot transfer the guest twice or revive it. |
| ONB07 | Revalidate source/target revisions and resume interrupted plans without partial application. | A newer allergy cannot disappear because the preview was old. |
| ONB08 | Keep staff identity/assurance independent from consumer and guest identity. | Same email supplies no role/session/import bridge. |

## SCN

| ID | Required behavior | Acceptance intent / boundary |
| --- | --- | --- |
| SCN01 | Provide one barcode/label entry feature, including manual recovery/mismatched-label reporting and catalogue search. | Known barcode lookup is not forced through photo upload or OCR. |
| SCN02 | Separate up to two product regions per photo and expose each successful result immediately. | No label contamination or forced correction of a failed sibling. |
| SCN03 | Version original/extracted/confirmed/corrected private inputs and uncertainty. | Private corrections cannot automatically overwrite published catalogue facts. |
| SCN04 | Distinguish not found, unavailable, unreadable, partial and cancelled states. | Provider failure is not reported as absence or compatibility. |
| SCN05 | Coordinate one initial plus three transient retries per product; manual retry creates newly admitted work. | Layered retries/redelivery do not multiply the business attempt budget. |

## QUE

| ID | Required behavior | Acceptance intent / boundary |
| --- | --- | --- |
| QUE01 | Hold at most two pending photos per device with at most two product items in each. | A third pending photo is rejected with recovery choices. |
| QUE02 | Auto-upload FIFO on permitted connectivity; Wi-Fi default and cellular off; one upload active. | OS scheduling/permissions are truthful and do not force mobile data. |
| QUE03 | Free a slot only after confirmed durable server acceptance. | Staged bytes and an unconfirmed response do not prove handoff. |
| QUE04 | Expire unaccepted photos 24 hours from capture; accepted jobs continue independently. | Offline/freshness waiting does not pause TTL; device time anomalies require policy. |
| QUE05 | Apply eligible local 18:00/21:00 pending-photo reminders and owner/device-bound suppression. | No reminder after acceptance/discard/expiry; exact UI and timezone dedup are reviewed. |
| QUE06 | Preserve owner isolation and explain explicit logout/photo-loss consequences. | Network interruption is not logout; no automatic transfer to another account/guest. |

## ACT

| ID | Required behavior | Acceptance intent / boundary |
| --- | --- | --- |
| ACT01 | Make purchase/use questions optional with explicit unanswered/bought/not-bought and separate tried semantics. | A scan, dismissal or absent answer is not a purchase label. |
| ACT02 | Store editable calendar-dated purchases without stores or prices. | AM local-today default remains attributed; future/unknown date edge policies stay explicit. |
| ACT03 | Allow repeated physical purchases while deduplicating retried responses to one scan item. | Do not merge separate shopping events simply because product IDs match. |
| ACT04 | Permit only the one eligible purchase follow-up with user disabling and current suppression. | AM next-day 18:00 grouping direction and residual repeat-opportunity identity are preserved. |
| ACT05 | Correcting to not bought atomically voids the linked purchase as specified. | No partial response/purchase state and no deletion of unrelated events. |

## FBK

| ID | Required behavior | Acceptance intent / boundary |
| --- | --- | --- |
| FBK01 | Require registration for optional rating/review submission. | Guest scan/discovery access does not imply guest feedback writes. |
| FBK02 | Use 1–5 category criteria and optional text, including products tried without purchase. | Criteria definitions remain versioned team decisions. |
| FBK03 | Keep one current review per user/product, revisions and formulation/input references. | Canonical collisions and AM’s prompt direction are not silently overwritten. |
| FBK04 | Keep feedback/reputation separate from scientific score and hard eligibility. | No ratings average can override an allergy or establish health evidence. |

## DISC

| ID | Required behavior | Acceptance intent / boundary |
| --- | --- | --- |
| DISC01 | Provide two product comparison slots. | Selections remain isolated to their owner; AM restart persistence is attributed. |
| DISC02 | Compare within the same reviewed functional group. | Unknown grouping cannot justify a personal winner. |
| DISC03 | Validate product/formulation membership and reference agreement. | A client cannot pair an unrelated formulation with a product. |
| DISC04 | Version comparison runs and preserve available facts without forcing a winner. | Pinned history is distinguishable from a current result. |
| DISC05 | Provide For You and similar alternatives within permitted source coverage. | Guest eligibility remains attributed/reconciled, not silently revoked by option cards. |
| DISC06 | Apply hard eligibility separately from soft preference ranking. | Unknown evidence is not proof of compatibility. |
| DISC07 | Record actual ML/method/model version and evaluate against a baseline. | Hardcoded ranking alone does not meet trained-ML evidence. |
| DISC08 | Serve stable saved result pages without new inference on every read. | Reopening/reconnect does not silently consume a new job/quota. |
| DISC09 | Create explicit new work when the user chooses reassessment. | Relevant stale indicators do not rewrite an old assessment. |

## ASK

| ID | Required behavior | Acceptance intent / boundary |
| --- | --- | --- |
| ASK01 | Enable Ask Shufia for registered consumers only. | Guest/staff tokens do not accidentally inherit consumer chat access. |
| ASK02 | Support bounded selected product/comparison context and in-depth multi-product questions. | Extra attached context stays explicit and current ownership is checked. |
| ASK03 | Automatically retrieve relevant authorized profile/scans/purchases/ratings. | Functional retrieval does not establish external-transfer or training permission. |
| ASK04 | Restrict assistant business access to typed read-only retrieval. | No arbitrary SQL/network or business mutation tool. |
| ASK05 | Enforce rolling usage via durable reservations and ledger under the chosen future units/window. | No duplicate logical charge on replay; uncertain external work is reconciled. |
| ASK06 | Allow one active generation per conversation with server ordering and cancellation. | Concurrent messages cannot mix outputs or bypass busy state. |
| ASK07 | Store actual context/source revisions and saved/incomplete output. | Citations refer to what was retrieved; incomplete output is visibly incomplete. |
| ASK08 | Abstain or clarify when evidence is absent, conflicting or outside scope. | No invented ingredient facts, individual diagnoses or unsupported cited claims. |
| ASK09 | Resume observation without regeneration or automatic duplicate quota spending. | SSE reconnect and history reads are not create-generation commands. |

## ADM

| ID | Required behavior | Acceptance intent / boundary |
| --- | --- | --- |
| ADM01 | Use separate staff package/access/realm with password plus staff passkey. | Consumer/provider sessions alone grant no staff authority. |
| ADM02 | Invite staff only after restricted first-admin bootstrap. | No public bootstrap or invented designated administrator. |
| ADM03 | Apply additive Contributor/Reviewer/Administrator bundles with current checks. | Administrative status is not universal content approval. |
| ADM04 | Exclude raw private consumer histories by default; separately scope analytics. | Aggregate access does not become row-level browsing. |
| ADM05 | Contributor edits create versioned drafts. | Unreviewed revisions cannot inherit publication approval. |
| ADM06 | Require independent reviewer approval of the exact revision. | Self-review and edited-after-review publication fail. |
| ADM07 | Commit catalogue publication receipt/content/outbox together and reconcile app outcome. | No pretend cross-database atomic commit. |
| ADM08 | Protect role/security changes with fresh required factors and last-admin invariant. | Concurrent removal cannot leave no activated admin. |
| ADM09 | Use bounded role-preserving recovery with code/independent admin/operator rules. | No recovery route grants a new role or revives suspended access. |
| ADM10 | Revoke affected sessions/grants on permission/security changes and recheck queued execution. | A stale token or formerly valid acceptance proof does not override current authority. |

## PRF

| ID | Required behavior | Acceptance intent / boundary |
| --- | --- | --- |
| PRF01 | Use owner-scoped expected revisions for atomic profile updates. | Concurrent edits return conflict instead of silent allergy loss. |
| PRF02 | Advance relevant personalization revision and preserve historical profile references. | Compatibility and learned outputs identify which declarations they used. |
| PRF03 | Keep explicit declarations separate from learned preferences. | Model inference never silently changes the user’s declared restrictions. |

## SES

| ID | Required behavior | Acceptance intent / boundary |
| --- | --- | --- |
| SES01 | Provide one-hour registered access, 30-day consumer refresh inactivity and coordinated rotation. | AppDB authority/reuse/revocation remain current. |
| SES02 | Require per-device weekly qualifying proof, deferred through ongoing use. | Another device, refresh or SSE reconnect does not reset the weekly timer. |
| SES03 | Require fresh purpose-bound sensitive proof for at most five minutes. | Normal token alone is insufficient; server proof differs from local biometrics. |
| SES04 | Apply scoped revocation/reset and independent staff lifetime/assurance rules. | Consumer reset does not promote staff or recover provider-only passwords. |
| SES05 | Make explicit offline logout honest about unconfirmed server revocation. | No false “all devices revoked” claim without network confirmation. |

## NOT

| ID | Required behavior | Acceptance intent / boundary |
| --- | --- | --- |
| NOT01 | Enforce current eligible photo/purchase reminder policy and controls. | AM’s detailed timing/grouping rules retain attribution and edge holds. |
| NOT02 | Bind delivery endpoints to current owner/device and detach on logout/import/retirement. | Old-owner pushes do not reach a new shared-device user. |
| NOT03 | Use privacy-preserving previews and never equate delivery with reading or purchase. | No allergy/product/history data in generic lock-screen payloads by default. |
| NOT04 | Separate identity-security email from optional engagement notifications. | Only the dedicated narrow worker can issue eligible identity proofs. |

## NFR

| ID | Required behavior | Acceptance intent / boundary |
| --- | --- | --- |
| NFR01 | Security | Enforce typed authority, least privilege, verified inputs, bounded proof/workflow/AI surfaces. |
| NFR02 | Privacy | Separate shared/private data; minimize transfers and analytics; retain policy holds explicitly. |
| NFR03 | Durability | Use durable local commits, outboxes, idempotency, fences and observable cancellation races. |
| NFR04 | Responsiveness | Return receipts for long work and preserve usable partial/offline mobile behavior; targets measured later. |
| NFR05 | Bounded resources | Limit inputs, retries, connection buffers, jobs, model work, abuse and disk/memory; actual values pending measurements. |
| NFR06 | Recovery | Reconcile security journal, identity generations, jobs, files and accounting before restored work resumes. |
| NFR07 | Contract compatibility | Version validated DTO/API/events; test QUERY/SSE/schema tools instead of assuming compatibility. |
| NFR08 | Modularity | Keep domain independent of Express/SQL/provider SDKs; use public ports, repositories and explicit ownership. |
| NFR09 | Observability | Use sanitized structured diagnostics and low-cardinality metrics; critical audit/journal stays separate. |
| NFR10 | Information integrity | Preserve provenance, revision/uncertainty, withdrawal and no-false-suitability semantics. |
| NFR11 | Dependency assurance | Review exact software/model/data rights, versions, maintenance and advisories before selection. |
| NFR12 | Cost | No mandatory spend beyond domain/server; free trials and unmeasured server assumptions are not proof of fit. |

## Policy and specification completion holds
No choice of scientific score formula/scale/threshold, retention/deletion/export period, age/country applicability, public review policy, real-user training eligibility, external AI service, exact OCR/model package, Flutter library or unmeasured capacity value is approved by these tables. The [106-card meeting pack](../planning/meetings/2026-12-08/README.md) and its reconciliation identify those choices. Final API paths, transport versions and research-dependent physical fields need explicit contract/model review.
