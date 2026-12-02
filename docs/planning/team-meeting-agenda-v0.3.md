# Shufia team meeting preparation agenda

Version v0.3 | Prepared 3 December 2026 at 00:29 EET (UTC+02:00) | NK, AM and CS

Meeting date/time: TBD. Participants: NK, AM and CS. This is preparation, not an invitation or assigned work. Proposed facilitators/preparation owners below require team agreement.

## Purpose and required outputs
Agree a versioned requirements/design baseline, decide or explicitly defer all 32 A–G items, review the proposed architecture/data/contracts, reconcile AM's scaffold with the design and assign research/actions. Do not force unsupported scientific, licensing or privacy decisions merely to clear the agenda.

Leave with:
- [Decision worksheet](decision-worksheet-v0.3.md) completed with outcomes/rationale.
- [Meeting outcome record](meeting-outcome-template-v0.3.md) capturing participants, approval scope, evidence, action owners and follow-up dates.
- Agreed supported demonstration catalogue/languages and evidence for the 4 December progress update; final submission remains 16 April 2027.
- Approved architecture choices distinguished from diagrams still under review.
- A list of documents/contracts that may proceed and those blocked by unresolved policies.
- Repository review/merge and source-of-truth conventions, without changing licenses or importing data at the meeting.

## Preparation by participant
| Participant | Suggested preparation | Bring to meeting |
| --- | --- | --- |
| NK | Review approved baseline, all A–G questions and architecture/data/contracts; facilitate status discipline | Proposed diagrams, this pack, concrete user-flow examples, list of remaining design dependencies |
| AM | Present public API/contracts/data models/commercial-use research and verify catalogue work referenced by the repository | Source register; terms/retrieval dates; permitted operations; sample redacted schemas; current code/checkpoint/manifests; coverage/freshness/count evidence; fallback and rate-limit notes |
| CS | Review consumer/admin flows, security boundaries, test/device access and interface implications | Comments on model/contract usability, resources and test scenarios; roles to confirm, not assumed expertise or availability |
| All | Read the feature review and mark accept/change/defer against IDs | Proposed alternatives, supporting evidence, capacity/resource constraints and questions |

No secrets, full private profiles, private photo payloads or credential-bearing checkpoint URLs belong in slides, public PRs or meeting notes.

## Pre-read order
Baseline → [source review](source-snapshots/feature-consistency-review-v0.3.md) → architecture → conceptual model → contracts → repository closeout. Use the worksheet during discussion, not the historical agenda as a competing decision list.

## Suggested meeting sequence
Timeboxes are optional meeting guidance, not project effort estimates. If research is incomplete, defer explicitly or split the discussion into a follow-up.
| Order | Topic | Suggested minutes | Lead proposal | Required outcome |
| --- | --- | --- | --- | --- |
| 1 | Opening, evidence status and advisor update | 10 | NK/all | Confirm authority, no implementation claims and what can honestly be shown/reported on 4 December |
| 2 | Assessment meaning and data supply: A1–A6 | 25 | AM + NK | Sources/rights status, score intent, missing data, restrictions versus preferences, private correction scope |
| 3 | Capture/queue workflow: B1–B6 | 25 | NK + CS | Event ordering, photo-product association, success timing, retry unit and queue handoff/failure behavior |
| 4 | Guests/identity/import: C1–C5 | 20 | All | Capability matrix, true conflicts, migration commit point, credential ownership and account linking |
| 5 | Discovery/activity/assistant: D1–D5 | 20 | All | Comparison model, history behavior, review/formulation mapping, purchase relationships and chatbot bounds |
| 6 | Notifications: E1–E3 | 15 | CS + NK | Reminder unit/timezone, deduplication, controls and permission-denied behavior |
| 7 | Staff/network/analytics: F1–F3 | 15 | All | Permission boundaries, publication process, aggregate definitions and progress delivery requirements |
| 8 | Research/scope/document holds: G1–G4 | 10 | All | Named research actions, country/age/language/edge-category scope, status and license interpretation |
| 9 | Architecture review and closeout | 10 | All | Mark architecture/model/contract proposals accepted or still open; approve next design work and action owners |
Total suggested time: 150 minutes. No meeting is scheduled by this document.

## Architecture questions to review without inventing product policy
- Are the module/write-ownership boundaries in the blueprint suitable for this monorepo?
- Do separate API/worker runtimes and PostgreSQL durable jobs meet the intended design?
- How should apps/mobile, apps/api, services/catalogue-worker and packages/contracts map to the proposed boundaries?
- Where should the future admin package and non-catalogue workers live? Existing paths need not be renamed.
- The development Compose file contains one Redis instance; the approved design calls for two. Agree an infrastructure change separately.
- Confirm which catalogue schema migrations belong to the imported worker versus the shared application; never run migrations through two owners.
- Identify policy-dependent model/contract fields; do not approve final DDL or generated clients from this conceptual draft.
- Decide future branch protection/security contact responsibilities; no administrative settings are altered here.

## Research deliverable checklist
AM/source review should cover access, storing, caching, public display, redistribution and ML/retrieval uses separately. Record source/release IDs, provenance, formulation/market ambiguity, missingness, freshness, language coverage, sample payloads and failures, authentication/rate controls and current terms. Source names in THIRD_PARTY_NOTICES.md are leads, not clearance or proof of current dataset contents.
For external catalogue artifacts: recover the latest checkpoint and manifests; preserve checksums; exclude raw data and secrets from Git; verify code/license/migration history before proposing import.
Privacy research should establish applicability and launch-country requirements, age eligibility, sensitive declarations, external transfers, retention/deletion/recovery and legal wording for automatic chatbot context. Do not assume GDPR is the only relevant framework or that applicability has been settled.

## Decision method
For each ID: state the scenario → examine evidence → choose accept/change/defer → record resulting rule/rationale → record impact on screens/entities/contracts/security → assign any action owner and agreed follow-up date. Evidence-gated items stay deferred if evidence is missing.
Code review approval, repository merge and product/scientific/privacy approval are separate outcomes.

## Advisor progress evidence
The repository is a scaffold. Design drafts, contracts and diagrams can be reported as design work; they do not demonstrate sign-in/scanning, OCR/ML quality or a deployed service. Ask the team what working evidence exists outside this repository and reconcile it with the proposed 4 December demonstration. Do not reschedule either milestone implicitly.

## Closeout checklist
- Every A–G ID has a recorded disposition, including explicit continued deferral where necessary.
- Approved requirements and new team approvals are separately identified.
- Source/licensing and model/data limitations are visible.
- Architecture decisions receive ADRs only after actual agreement.
- Owners and follow-up dates are agreed, not preassigned by this pack.
- Next sprint has reviewable outputs and no dependent implementation is authorized by a placeholder.
