> **Historical / superseded detail — 8 December 2026.** Original module/queue proposals are historical; current domain/runtime contracts govern. See [current specification](../architecture/domain-structure-v0.4.md). The original text below is retained for traceability, not new approval.

# Shufia module contracts and workflow skeletons

Version v0.3 | Prepared 3 December 2026 at 00:29 EET (UTC+02:00) | NK, AM and CS

Status: proposed internal interfaces and technical workflow sketches, not final OpenAPI or approved A–G behavior. Use packages/contracts for future authoritative external contracts.

## Contract conventions
- Establish a server-verified actor context; request content cannot choose owner, staff capability, publication approval or an assurance level.
- Use opaque resource references and explicit content/model/rule revisions. Ownership checks apply to parent and child references.
- Separate command acceptance, durable operation status and result resource. The transport and user-facing progress contract remain F3.
- Idempotency binds actor, method/command, concrete target and relevant request content, not route template alone. Replays still require authorization.
- Use typed errors rather than raw provider text, stack traces or free-form model instructions. Proposed error families: invalid input, not visible/authorized, conflicting revision/state, policy not configured, dependency unavailable, admission denied and operation failure.
- Unresolved policy is a design dependency, not an invented favorable score or production default. Operational UI treatment remains for requirements review.

## Candidate internal contracts
| Contract | Inputs after authorization | Output responsibility | Open policy dependency |
| --- | --- | --- | --- |
| ResolveIdentity | Verified provider/session evidence | Principal and authorized context | C5/F1/G1; linking/lifetimes/recovery |
| ReadProfileSnapshot | Authorized owner and revision selection | Explicit declarations and version reference | A3/A4/C2/D2 |
| PlanImport | Proven guest plus registered principal references | Proposed merge/conflicts and workflow reference | C2–C4 |
| ResolveCatalogueTarget | Barcode/source/market hints or reviewed identity | Candidates with provenance/ambiguity | G2/AM sources; no guessed uniqueness |
| ReadReviewedFormulation | Product/formulation reference | Reviewed facts and source/status references | A2/A5/G2 |
| SubmitCaptureCommand | Owned photo/input references and intent | Durable command/operation reference | B1/B2/B5; exact acceptance semantics open |
| ExtractLabel | Owned operation/input references | Typed fields, uncertainty and provenance | OCR selection/confirmation B1 |
| EvaluateAssessment | Authorized input/profile/method references | Structured assessment and provenance | A1–A6; no formula selected |
| RecordActivity | Owned scan/purchase/use intent and date if relevant | Durable distinct activity reference | D3/D4 |
| UpdateExperienceFeedback | Owned target, criterion version, values, concurrency reference | Current feedback revision | D3/G3; private/public rule open |
| BuildDiscoveryResult | Authorized context and eligible target references | Comparison/recommendation output references | A4/A6/D1/AM ranking |
| AnswerWithContext | Registered actor, conversation and product/context references | Read-only answer with authorized citations | D5/G1; usage and external boundaries |
| ApplyStaffCommand | Staff actor, capability, target revision, proposed change | Audited command/result reference | F1 publication policy |
| ReadOperation | Authorized owner or specifically authorized staff capability | Safe durable lifecycle/progress projection | F3; no raw internal errors |

These names describe boundaries; they are not promised external URLs or selected programming-language interfaces.

## Workflow 1 Durable command execution
```text
actor := verify_request_identity()
input := validate_structural_input()
authorize_actor_and_references(actor, input)
policy := resolve_required_policy_versions()
if required policy is undecided:
    report design/configuration dependency; do not invent a result
admission := evaluate_configured_admission(actor, command_cost)
transaction:
    reserve command idempotency for concrete target
    insert originating record, operation and durable job references
commit
return accepted operation reference

worker:
    claim job with lease/generation
    recheck actor/resource/purpose eligibility
    load permitted input references
    execute bounded adapter/domain work under configured attempt policy
    recheck lease, cancellation and authorization before publication
    transactionally publish result and outcome plus required outbox events
```
This does not select OCR confirmation ordering, expiry races, retry numbers or live-delivery protocol. At-least-once execution requires duplicate-safe publication; exactly-once external compute/billing is not promised.

## Workflow 2 Import and allergy gate
Verify ownership of guest and registered contexts → ask configured ImportPolicy to plan the merge → stage/report actual conflicts → use approved declare/remove/unanswered choices → commit according to the team-selected C3 boundary → keep access gate authoritative on the server → reconcile duplicate migration attempts.
The mandatory allergy-resolution rule remains approved. Whether history can be staged/committed separately and when declining import remains possible are C3 decisions; the sketch does not choose them.
Never implement a public guest-ID-to-account import without proof of ownership.

## Workflow 3 Shared content change
Verify independent staff session/capability → validate target revision and proposed content → invoke configured publication policy → commit the permitted content revision and audit/outbox references → invalidate affected shared representations.
Who can approve whose changes and whether a second reviewer is mandatory remain F1. No self-approval rule is installed by this draft.

## Workflow 4 Assistant
Verify registered principal → retrieve only authorized context permitted by configured policy → apply admission/usage policy → call approved model adapter with bounded input → validate safe result/citation references → publish read-only response after final permission checks.
Ask Shufia carries selected products as context references, never as a privilege grant. Purchase-history inclusion, context bounds, quota accounting and interruption remain D5; external data categories remain G1/AM review.

## Transaction and race review
Candidate transactions include command+job creation, result+operation publication and content revision+outbox. Which domain updates must join an import or capture transaction remains policy-dependent.
Test stale revisions, simultaneous profile writes, cancellation versus publication, repeated import commands, provider timeout after a successful call, account-policy revocation during work and cache invalidation after publication. These are planned checks, not executed feature tests.

## External contract readiness
The historical October API contract should not be used as the production baseline. Reconcile guest principals, consumer sign-in options, separate admin access, provisional products, capture associations and numerical-score outputs after team decisions. Do not generate authoritative mobile clients from unresolved placeholders.
