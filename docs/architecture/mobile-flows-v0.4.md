# Mobile functional flows and frontend boundary

Version v0.4 | Consolidated 8 December 2026 | Asia/Beirut | Design baseline; implementation pending

## Fixed product surface; Flutter choices held
Flutter/Dart and Android consumer demonstration are accepted; a distinct Shufia Admin mobile package uses the same server with its own realm. Admin platform and consumer iOS scope are not silently selected. English UI core, Arabic interface optional. Architecture/state/routing libraries, plugin packages, exact layout and secure storage/background implementation are expressly team TBD. These flows specify behavior without approving Riverpod, BLoC, go_router or a generated Flutter structure.

## Consumer flow inventory
| Flow | Required behavior | Important edge state |
| --- | --- | --- |
| Start/guest/sign-in | Explicit account or proof-bound guest; fast strict answer-state setup | No previous owner data; provider proof freshness verified before claiming it |
| Onboarding/profile | Declared/none/unanswered; expected revision; no silent hard-restriction weakening | Conflicts gate normal access until explicit resolution; prompt dismissal is not resolution |
| Camera/barcode | One scan feature; known barcode request/response or label capture | Not found/unavailable is distinct; photo budget does not limit barcode lookup |
| Label capture | Up to two product regions; two pending photos; explicit association/correction | More than two/unreadable/full queue needs selection/retake/recovery, not silent discard |
| Pending queue | Owner-bound persistence, FIFO Wi-Fi upload/cellular default off, TTL | Clock/reboot anomalies, expired transfer and unconfirmed acceptance need defined recovery |
| Product result | Identity, prominent personal/high findings, separate score/compatibility, ingredients/nutrition, evidence and actions | Immediate success even if sibling failed; failed card is not rendered as a result |
| History | Dated scans/purchases/ratings and versioned result | Historical compatibility is not represented as current after relevant changes |
| Purchase/use feedback | Optional independent purchase/tried/review actions, editable date, no prices/stores | Gifts/samples do not require a fabricated purchase; corrections are transactional |
| Comparison | Two same-use slots, browse/scan to replace or fill | Unknown category/insufficient facts means no forced winner |
| Discovery | For You/similar under explicit eligibility and uncertainty | Guest recommendations are AM direction; any change must be recorded |
| Ask Shufia | General and contextual product/comparison access, registered gate and rolling allowance | Busy/cancelled/incomplete/current-context states; reconnect does not regenerate |
| Sensitive settings | Purpose-bound fresh password/passkey/provider proof, max five-minute window | Local biometric unlock alone is not fresh server proof; leave/background relocks |
| Logout/account switch | Clear private presentation and credentials; explain queued capture consequence | Offline cannot confirm remote revocation; no automatic owner transfer |

## Result semantics and presentation
Earlier semantic content order is approved, exact UI is not. High-importance personal conflict cannot be hidden under a favorable general score. Show unknown/incomplete data clearly and allow evidence/provenance inspection. Only successful product cards are shown; AM’s brief failure/retry notice is a separately recorded refinement. Do not force the user to correct a failed sibling before viewing the success.

Comparison selections persist across navigation/restart in AM D1; the precise local/server persistence and cross-device conflict behavior remain team review. Historical snapshots versus latest view need clear labels. Source normalization, multi-photo front/back assembly and cross-photo operation grouping require explicit contracts, not inferred adjacency.

## Connectivity and notifications
Background upload is best effort under platform constraints, current network setting, owner and session eligibility. Wi-Fi auto-send is the default; mobile data is user-controlled. Weekly-due offline capture does not pause TTL. Do not claim exact 18:00/21:00 execution where the OS delays work; preserve eligibility/deduplication rules.

AM E1–E3 specifies queue-level reminders at 18:00/21:00 local; grouped next-day 18:00 purchase follow-up; independent master/photo/purchase switches and generic lock-screen previews. The optional Tips/product updates category/cadence is AM-only accepted. Endpoint binding is device/owner scoped; logout, guest retirement, completion, correction, expiry and opt-out suppress stale messages. Delivery is not reading, and dismissal is not purchase evidence. See source reconciliation before treating overlapping workbook options as blank decisions.

## Frontend architecture candidates, not selections
Feature-first presentation with repositories and explicit session/queue coordinators is a candidate. MVVM with optional domain use cases, layered features, Riverpod/BLoC/native notifier options and router/secure-storage/background packages must be evaluated at the meeting. Keep the API’s typed gates/errors/version strings independent of a chosen widget/state library. Local storage encryption/key access and platform backup/reinstall policy need device verification.

## Accessibility and acceptance
Test readable uncertainty labels, color-independent conflict meaning, large text, contrast, screen-reader order and recoverable errors. Core tasks include first guest scan, unknown-label correction, partial success, allergy conflict/import, comparison, offline queue, weekly return and contextual assistant. No generated app/build or usability test result is claimed here.
