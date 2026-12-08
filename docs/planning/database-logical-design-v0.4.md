> **Historical / superseded detail — 8 December 2026.** Current types, ownership, transactions and migration rules supersede earlier candidate mechanics. See [current specification](../database/schema-design-v0.4.md). The original text below is retained for traceability, not new approval.

# Shufia logical persistence design v0.4

Version v0.4 | Updated 5 December 2026 | Design consolidation

This refines the [v0.3 conceptual model](conceptual-data-model-v0.3.md) from the recorded answers. It is not final SQL, executable migrations or permission to process real sensitive profiles. Exact types/indexes and retention require another pass.

## Database placement recorded 6 December 2026
NK selected an application database for identity, user activity and runtime, plus a separate catalogue database. Keep private provisional products, profiles/imports, feedback, jobs, conversations and notification/accounting state in the application database. Shared catalogue references from those records are versioned external references, not native cross-database foreign keys. See [ADR 0003](../adr/0003-database-layout.md) and [data-access specification](../architecture/data-access-spec-v0.4.md). Shared evidence placement remains proposed. The relation groups below describe ownership, not one physical database.

## Ownership and identity
Proposed principal realms: guest, consumer and staff. Consumer/guest-owned data never becomes staff-owned because email matches. Authentication identities reference issuer/provider subject and principal; proof-based linking is distinct from matching an email string.
A session/credential references one principal and assurance context. Guest IDs are not credentials. Profile/review/import/job references must pass owner checks, not merely UUID syntax validation.

## Logical relation groups
| Group | Candidate relations | Updated invariant |
| --- | --- | --- |
| Identity | principal, auth_identity, credential/session, capability_grant | Separate staff realm/capability checks; credential lifecycle and session durations R04/R07 |
| Profile | profile_version, declaration_domain, declared_condition, soft_preference | Domain status explicit; declared/none/unanswered not inferred from empty lists |
| Import | import_plan, import_conflict, import_resolution, migration_outcome | Proof of both principals, source/target revision binding, atomic commit, one successful migration target |
| Catalogue | product, identifier_observation, formulation_version, comparison_group | Identifier may have candidates; reviewed/formulation provenance distinct from observed payload |
| Inputs | private_product, photo, product_capture, capture_input, extraction_version | Provisional identity can support purchases/reviews without public catalogue publication; photo-region associations explicit |
| Evidence | source, source_rights_reference, evidence_claim_version, claim_source, method_version | Reviewed claims and versioned methods; no active numerical method invented |
| Activity | scan, purchase, use_declaration, scan_purchase_decision | Repeat events stay distinct; purchase date-only, no store/price columns |
| Feedback | feedback, feedback_revision, feedback_rating, current_feedback, criterion_version | Registered consumer only; current per product, revision/input version retained, collision prompt |
| Assessment | assessment, assessment_input_reference, assessment_evidence | Exact profile/formulation/private-input/method/source references; unknown/partial states not numeric zero |
| Discovery | comparison_selection, comparison_target, recommendation_run/item | Two slots, same purpose, isolated persistence; uncertain compatibility cannot produce suitability winner |
| Assistant | conversation, message, message_part/citation, inference_request | Registered owner; partial text visibly incomplete; logical-request usage identity independent of provider attempt |
| Processing | operation, job, provider_attempt, idempotency_record, operation_event, outbox | Durable owned status, bounded retry policy and duplicate-safe publication; replay history lifetime R02/R06 |
| Notifications | preferences, notification_intent, delivery_attempt, suppression_reference | Separate service/engagement categories, revalidation, logical-recipient deduplication and generic provider payload |
| Governance | policy_reference, audit_event, privacy_request, aggregate_definition/output | Capability-scoped use; no indefinite retention or raw-row analytics approval |

These names are proposals, not a mandate for one physical table per concept. Match imported catalogue schema ownership only after its migration history is recovered.

## Key relationship views
```mermaid
erDiagram
    PRINCIPAL ||--o{ PROFILE_VERSION : owns
    PROFILE_VERSION ||--o{ DECLARATION_DOMAIN : records
    PROFILE_VERSION ||--o{ DECLARED_CONDITION : contains
    PRINCIPAL ||--o{ IMPORT_PLAN : targets
```

```mermaid
erDiagram
    PRODUCT ||--o{ FORMULATION_VERSION : versions
    PRODUCT ||--o{ FEEDBACK : concerns
    FEEDBACK ||--o{ FEEDBACK_REVISION : versions
    FORMULATION_VERSION o|--o{ FEEDBACK_REVISION : references
```
The second view omits the alternative private-input reference. Each review revision must refer to exactly one reviewed formulation or owned private input version; null must not mean unversioned feedback.

## Proposed constraint catalogue
- Identity provider subjects must be unambiguous within their provider/realm; email alone does not select a merge target.
- One profile version number per principal; current pointer references that principal's version. Revisions detect cross-device conflicts.
- A declared domain requires actual entries; none-declared forbids entries; unanswered is distinct. Cross-domain lists cannot silently change one another.
- A product/formulation pair and every owner-bound parent/child reference must agree. Prefer enforceable composite keys/foreign keys where appropriate.
- Private product/capture/extraction targets remain owner-scoped. User confirmation never sets a shared publication flag.
- At most two distinct product associations per photo; enforce atomically during concurrent writes. Multi-photo product association is a separate relation.
- Local pending-photo capacity is not a substitute for server job/admission limits. Queue scope and transfer expiry remain R03.
- A logical import has at most one committed migration outcome. Staged changes do not alter live profile/history; commit verifies source/target revisions and resolved conflicts.
- One current feedback reference per consumer and current product identity; versions reference exact formulation/private input. Product merges that create collisions need resolution, not arbitrary last-write wins.
- Purchases remain separate events after identity normalization; migration replay must not duplicate them. Date defaults are a UI/application operation, not UTC timestamp truncation.
- Available numerical score requires a referenced published method and sufficient inputs under that method. An unavailable score must have no numeric value.
- Operation succeeded requires a retrievable result reference; failed requires safe error details; needs_input requires an actionable owned resource. Other states must not carry those terminal/input fields.
- Event IDs/sequence references are scoped to an operation; replays recheck current ownership and authorization.
- A committed result/outcome and required outbox effects use coordinated transactions. Leases fence stale workers before publication.

## Physical design still required
Constraint implementation for current pointers, concurrent association limits, migration staging, dynamic criteria and product merges; workload-driven indexes; row/role enforcement; retention/deletion/cascade choices; encryption/backups; provider schema reconciliation.
Scoring semantics and lifecycle gaps are R01–R10. Do not generate permissive production migrations just to avoid unresolved decisions.

## Input and result freshness
Private correction produces a new version. Shared evidence/formulation updates produce new versions/status transitions. Historical assessment records retain references under approved retention, while current-result checks use authoritative change metadata.
No record is assumed anonymous or indefinitely retainable merely because IDs are randomized or revisions are immutable.
