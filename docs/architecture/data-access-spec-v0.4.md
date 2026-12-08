# Data ownership, SQL access and transaction contracts

Version v0.4 | Consolidated 8 December 2026 | Asia/Beirut | Design baseline; implementation pending

## Database ownership
AppDB holds typed subjects/accounts, credentials/sessions/grants, profiles/imports, private capture/correction data, scans/assessments, purchases/feedback, discovery, conversations, runtime/idempotency/usage, delivery intents and audit references. CatalogueDB holds shared products/formulations/source facts and shared review/publication knowledge under the selected research model. Research-dependent ingredient/nutrition/evidence fields remain explicitly unset. Two logical databases may share one PostgreSQL server; it is not host-level security isolation.

No consumer allergy/profile/history/private correction belongs in public catalogue exports or catalogue-only ingestion credentials. Cross-database product/formulation references are application-validated stable IDs/version references, not native PostgreSQL foreign keys or automatic joins. Rights-permitted minimal snapshots may support history, but source licenses/retention govern what can be copied.

## Kysely, pg and UnitOfWork
Use Kysely with pg. Repositories are infrastructure implementations of domain/application ports; module SQL remains owned by that module. An application coordinator owns one AppDB UnitOfWork and passes its transaction context through participating repositories. Do not open nested unrelated commits for guest import or purchase-response changes. All transaction operations use the same pg transaction connection.

Parameterize values. Schema/table/column identifiers come from reviewed static code, never interpolation of user strings. Qualify identifiers and control search paths. Runtime service roles have no superuser, unrestricted DDL or migration-owner privileges. Separate migration credentials and database-specific runners enforce least privilege. Do not create one database account per consumer; service role and end-user authority are distinct.

## Ownership and type integrity
`access_subjects(subject_id, subject_type)` identifies consumer/staff/guest subjects. Each subtype references the pair with a fixed discriminator; planned deferred constraint enforcement ensures exactly one permitted subtype. Owner references use composite type-aware foreign keys where ownership is local. Do not store an unchecked `(owner_type, owner_id)` pair that can point anywhere. Repository queries still scope by authenticated subject/realm, target and expected parent; database references alone do not authorize a read.

Child IDs must agree with the authorized parent: scan item/capture, extraction/input version, formulation/product, review/formulation and comparison/product selection. A resource fetched by unscoped ID then trusted against client owner fields is not acceptable. Foreign private resources should not leak existence through detailed errors.

## Atomic boundaries
| Command | AppDB or CatalogueDB commit | Excluded from transaction |
| --- | --- | --- |
| Accept durable work | AppDB: authorized idempotency reservation, immutable input refs, operation/jobs, usage reservation and outbox | Upload transfer, model/provider calls and human confirmation |
| Guest import | AppDB: both proofs/current revisions, selected-data changes, conflict state/outcome and guest retirement | Preview/user decisions and shared catalogue changes |
| Purchase answer/correction | AppDB: linked response/event creation or logical void plus outcome/outbox | Optional notification delivery |
| Feedback edit | AppDB: registered owner, expected revision, criterion/formulation refs, immutable revision and current pointer | Public review publication/aggregate calculation unless separately approved |
| Worker publication | AppDB: operation/jobs locks, fence/current authority/cancel checks, result/terminal state, usage and outbox | Expensive execution |
| Catalogue publication | CatalogueDB: exact reviewed revision/current eligibility, command receipt and local outbox | AppDB outcome reconciliation; no pretend shared transaction |
| Security mutation | AppDB prepared intent, protected external journal acknowledgement, guarded mutation/audit/completion outbox | Journal and database cannot be one ordinary transaction |

## Concurrency
Use expected revisions for profile, feedback, draft and selection changes. Return 409 rather than silently overwrite declarations. Lock operation before jobs in deterministic order for cancel/finish. Guest import rechecks source/target revisions under the documented lock order and atomically retires only the proved guest. Unique active generation/receipt/effect constraints complement transaction checks; they do not replace ownership validation.

Do not hold transactions while waiting for passwords to hash, an email provider, OCR/model inference, a human answer or a remote API. When a check must occur outside the transaction, revalidate its captured revision/security binding before committing. SQL isolation/retry/index choices must be documented and tested; do not infer serializable execution from TypeScript types.

## Types and migrations
Use server UUIDv4 IDs/generations, `timestamptz(3)` for instants, `date` for purchase calendar days and IANA timezone text when timezone behavior matters. Positive bigint versions/sequences/fences cross JSON as decimal strings, not imprecise JS numbers. Purpose verifiers/digests are bytea plus algorithm/key version metadata. Final research-dependent scientific values/units remain deferred.

Separate KyselyMigrator streams/history per logical database, strict order, frozen applied files and reviewed compatibility changes. Migrations never auto-run at API/worker startup. Controlled nontransactional DDL has its own prerequisites, execution/check/recovery procedure; do not pretend every PostgreSQL operation fits one atomic migration. See [physical design boundary](../database/schema-design-v0.4.md) and [migration policy](../database/migration-policy-v0.4.md).

## Cache and cross-database truth
Read/validate authoritative current publication state and revision before selecting a shared cached result. TTL/invalidation does not guarantee instantaneous withdrawal everywhere. Private compatibility is composed under authorized profile/input revisions; it is not a globally shared response cache. Catalogue outages make current verification unavailable; clearly labeled retained historical facts may remain under policy without being represented as current.
