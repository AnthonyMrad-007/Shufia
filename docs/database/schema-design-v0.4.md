# Database design and physical-schema boundary

Version v0.4 | Consolidated 8 December 2026 | Asia/Beirut | Design baseline; implementation pending

## Status and purpose
This is the detailed logical/physical design basis for the accepted two-PostgreSQL-database architecture. It consolidates stable runtime/identity representations, ownership and constraints. It does not create SQL tables or migrations, and does not finalize AM-dependent ingredient/nutrition/evidence/provider schemas. Candidate table names below refer to domain records, not a claim of a live database.

## Common representations
| Value | Intended PostgreSQL / transport representation | Constraint intent |
| --- | --- | --- |
| Resource / subject / recovery generation | UUIDv4, generated server-side | Never owner proof merely because difficult to guess |
| Instant | timestamptz(3); explicit UTC/offset transport | Server authority for grants, leases and security time |
| Purchase day | date | User-local calendar semantics, not guessed UTC midnight |
| Timezone | IANA zone name text | Validate selected supported zone; needed for local reminders |
| Revision / sequence / fence | Positive bigint; JSON decimal string | No JS-number precision loss; monotonic within its stated scope |
| High-entropy secret verifier | bytea HMAC-SHA-256 plus purpose/realm/key-version metadata | Raw reusable secret never stored |
| Password verifier | Argon2id encoded hash/parameters | Unique salt, guarded credential revision and policy rehash |
| Fingerprint | Canonical validated-input digest with representation/version | Idempotent identity includes owner/realm/method/target, not digest alone |
| Typed answer state | Reviewed enum/discriminator plus values | Declared, none and unanswered are not null-equivalent |

## AppDB entity families
| Family / candidate records | Stable key/relationship intent | Important state / invariants |
| --- | --- | --- |
| access_subjects; consumer_accounts; staff_accounts; guest_accounts | subject ID plus subject_type; each subtype fixed discriminator | Exactly one permitted subtype per root through planned deferred constraint enforcement; enabled/retired/security/recovery revisions |
| consumer_credentials; staff_credentials; provider_identities; passkeys | Realm/subject, credential ID, issuer/subject or verifier references | No automatic email linking; current credential revision and provenance; no raw provider proof |
| sessions; access_verifiers; refresh_families; refresh_generations | Subject/realm/session/family; unique current/consumed generation identity | Lifetime, last qualifying auth, weekly due/reference, activity policy, revocation and reuse status |
| sensitive_grants; restricted_challenges | Subject/realm/purpose/target/security/recovery binding | Proof time/max-five-minute grant where applicable; use/expiry/cancel semantics |
| staff_invitations; recovery_sets; recovery_code_verifiers; recovery_requests | Intended existing subject/role-preserving purpose | Atomic code/stage consumption, prior-set invalidation, last-admin invariant and independent approval |
| identity_workflows; identity_email_deliveries; proof_siblings | Workflow/stage/attempt; purpose/target/deadline | Original workflow deadline, verifier/expiry, bounded siblings and single successful stage redemption; no saved body/raw proof |
| profiles; declaration_revisions; onboarding_conflicts | Consumer/guest allowed owner and expected revision | Current explicit answer states, hard/soft declaration separation and personalization revision |
| guest_import_plans; import_receipts | Proved guest and consumer, source/target revisions | One target commit, selected private transfer and guest retirement atomic; no replay revival |
| capture_stages; captures; scan_items; private_input_versions | Owner, parent photo, at most two explicitly associated item inputs | Staged versus accepted ownership, digest/media/file reference and immutable corrections |
| scans; assessment_runs; assessment_snapshots | Item/input/formulation/profile/rule/model references | Dated result, explicit missing/unknown/partial state; no silent snapshot rewrite |
| purchase_responses; purchase_events; tried_states | Owner/scan item/response and independent event | Unique logical response effect, editable calendar date, logical void link, repeated physical purchases distinct |
| current_reviews; review_revisions; criterion_versions | Consumer/product/current pointer plus historical revision | Registered-only write; criterion/formulation/input references; no public visibility implied |
| comparison_selections; comparison_runs; recommendation_runs; result_pages | Allowed owner, selected product refs and execution version | Two slots, functional group, saved stable pages and actual model/method references |
| conversations; messages; generation_requests; assistant_outputs; context_refs | Consumer/conversation/ordered message and operation | At most one active generation; saved actual source references and incomplete status |
| operations; jobs; attempts | Owner/purpose/immutable input; job/attempt fence | Deterministic lock order, allowed attempts, cancellation, active lease and terminal result |
| command_receipts; usage_reservations; usage_ledger | Owner/realm/method/target/key plus fingerprint and logical request | Unique effect/reservation settlement; uncertainty represented; no raw secret replay body |
| app_outbox; inbox_effects | Stable event/effect ID and transaction-local origin | At-least-once transport dedup; publisher confirmation is not business completion |
| owner_event_counters; event_journal; stream_checkpoints | Owner/realm/generation and ordered sequence | Serialized numbering; opaque cursor binding; replay retention and bootstrap coherence |
| notification_preferences; endpoints; delivery_intents | Owner/device/category/target/event dedup identity | Revalidate current consent/settings/target; detach on logout/retirement; no content in generic preview |
| staff_roles; grants; audit_events; security_intents; completion_outbox | Exact actor/target/revision and safe security effect | Role/audit changes scoped; external protected journal remains separate from database rollback |

## CatalogueDB entity families — research-sensitive detail held
Shared product identity, identifiers/variants, formulation/input revisions, raw source observations, normalized ingredients/nutrition where permitted, source-rights metadata, scientific claim/method references, staff draft/submission/approval/publication/withdrawal records and catalogue outbox/command receipts. Exact units, serving structure, chemical/alias mappings, formulation keys, evidence hierarchy and licensed payload retention await AM/team evidence. A flexible source payload is not permission to accept arbitrary unvalidated data or private profile content.

## Relationship enforcement
Use root/subtype composite foreign keys with fixed type discriminators, per-subtype unique subject key and planned deferred exactly-one-subtype trigger. Owner-type permissions are checked: staff-only administration cannot use a consumer owner, and consumer private records do not accept staff ownership accidentally. Scope repository reads/writes by authenticated owner/realm in addition to FK existence.

Local parent-child relationships must agree: item/capture, extraction/input version, purchase/scan response, review/product/formulation, comparison/selection and message/conversation. Some catalogue references cross databases and cannot be native foreign keys; the ProductKnowledge adapter validates them and stores explicit historical references/snapshots only where rights permit. Never describe an unconstrained external reference as relationally guaranteed.

At-most-one active assistant generation, command receipt identity, current review pointer, refresh consumption, proof-stage redemption, guest retirement/import and event sequence uniqueness need physical constraints plus transactions. Cross-row capacity such as two slots/last activated administrator requires serialized invariant handling, not a fake simple CHECK over unrelated rows. Exact constraint/index SQL is the next reviewed artifact.

## Concurrency, index and access design
Expected revisions protect profile/review/draft edits. Operation-first/stable-job locks serialize cancel and completion. Subject/security locks and generation checks protect sensitive operations. Candidate indexes support owner/history order, available jobs/leases, current verifier lookup, workflow expiry, outbox relay, event replay and current publication selection; final index order/partial predicates follow measured queries. No blanket index on private payload content is introduced.

Runtime roles receive only reviewed object privileges; migration role is distinct and unavailable to normal API/workers. Catalogue-only collection is not a path to AppDB, and identity-email’s proof issuance is not credential mutation. Application authorization still checks subject/realm/permission on every execution path. Backups include coherent DB/file/key/config/journal recovery metadata under the separately approved policy; personal retention is not set here.

## Conceptual ownership diagram
```mermaid
erDiagram
  ACCESS_SUBJECT ||--o{ SESSION : owns
  ACCESS_SUBJECT ||--o{ PROFILE_REVISION : declares
  ACCESS_SUBJECT ||--o{ OPERATION : submits
  OPERATION ||--o{ JOB : schedules
  JOB ||--o{ ATTEMPT : executes
  OPERATION ||--o{ COMMAND_RECEIPT : records
  ACCESS_SUBJECT ||--o{ CONVERSATION : owns
  CONVERSATION ||--o{ MESSAGE : orders
```

This intentionally omits research-dependent catalogue fields. The complete family dictionary above is authoritative for scope; the diagram is conceptual, not generated DDL or a claim that every aggregate has exactly the same cardinality in final SQL.
