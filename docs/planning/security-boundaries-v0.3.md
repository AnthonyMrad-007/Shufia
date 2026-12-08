> **Historical / superseded detail — 8 December 2026.** Original security proposal is preserved; current session/journal/threat specifications govern. See [current specification](../security/threat-model-v0.4.md). The original text below is retained for traceability, not new approval.

# Shufia security boundaries and verification design

Version v0.3 | Prepared 3 December 2026 at 00:29 EET (UTC+02:00) | NK, AM and CS

Status: initial threat-model input and security design proposal. This is not a complete threat model, legal assessment, security certification or executed penetration test.

## Assets and trust boundaries
Assets: sessions and credentials; declared restrictions; private photos/history/reviews/chat; shared formulations/evidence; staff publication authority; durable jobs and spend/admission state.
Boundaries: mobile to HTTPS/API; consumer/guest identity to staff identity; API to database/Redis/storage; application to workers; worker to external provider; source observations to reviewed shared facts; operational data to approved aggregates.
Use the architecture blueprint and conceptual model to create final data-flow diagrams once provider and lifecycle policies are selected.

## Four required security layers
| Layer | Proposed design controls | Evidence required later |
| --- | --- | --- |
| Network | Public API entry only; private database/Redis/storage/worker interfaces; controlled provider egress; encrypted links as deployment requires | Reachability and configuration checks in a real deployment |
| Server | Separate runtime credentials, least privilege, secret handling, dependency/license review, isolated environments, backup/restore and update procedures | Config review, recovery drill and dependency evidence |
| Application | Resource ownership, independent staff sessions/capabilities, input/file limits, concurrency/idempotency and safe errors | Cross-user/staff-negative and race tests |
| AI | Treat label/provider text as untrusted, constrain retrieval, bound inference/resources, validate citations, keep model read-only | Injection, unauthorized retrieval and unsupported-answer tests |

## Abuse cases and proposed verification
| Threat | Boundary/control proposal | Verification case |
| --- | --- | --- |
| Guessing a guest/resource ID | Protected identity plus owner checks on every private reference | Wrong principal denied even with valid resource ID |
| Consumer session reused in admin | Distinct staff authentication/assurance and capability evaluation | Same email and consumer token cannot execute staff commands |
| Private correction poisons shared facts | Private extraction/input version separated from publication | Consumer edit cannot update reviewed formulation or evidence |
| Malicious upload or label instructions | Structural/media/resource checks and untrusted-text boundary | Malformed/oversized input rejected; instructions do not become tool privileges |
| Cross-user chatbot retrieval | Server-scoped references and citation resolution | Another consumer's history remains inaccessible |
| Duplicate job/commit | Durable idempotency and lease-aware result publication | Duplicate execution does not create duplicate durable effects |
| Cache leaks private context | Shared cache restricted to shared reviewed read models | Two principals cannot receive one another's private assessment/context |
| Authorization revoked during work | Recheck before publication | No newly published private result after disallowed state |
| Source/model hallucinates authority | Typed claims/provenance and explicit review boundary | Model cannot approve scientific claims or change permissions |
| Quota bypass through replicas/restarts | Shared admission authority and designed recovery/accounting | Concurrency and recovery tests after usage policy is approved |
| Logs expose sensitive payloads | Default structured, redacted operational fields | Logs omit raw credentials, allergy text, images and full chat |
| Analytics reveals individuals | Approved aggregates and suppression policy | F2/G1 must be resolved before thresholds/tests are finalized |

## Open dependencies
Staff bootstrap/2FA/recovery and publication F1; guest recovery/ownership C4; merge/state C2/C3; limits/retries B4/B6; transport F3; notifications E1–E3; external data flows/retention/age G1; analytics F2; sources and model rights G3/G4.
These controls are architectural proposals. They cannot substitute for a final threat model linked to implemented routes, assets, deployment settings and tests.

## Public repository handling
No real private data, tokens, checkpoints with credentials, uploaded labels or exploit details should enter this pack. Existing SECURITY.md reporting instructions remain unchanged. New security contact/private reporting and branch protection need repository-owner/team action.
