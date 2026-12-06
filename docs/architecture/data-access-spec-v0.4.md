# Shufia data access and transaction specification

Version v0.4 | Architecture refinement dated 6 December 2026
Status: proposed engineering specification. The reference layout assumes the recommendation in ADR 0003 (one PostgreSQL database with domain schemas/roles), which is not yet approved. Separate databases would require a revised atomic-import/transaction design rather than silently weakening C3.

## Candidate domain layout
| Namespace | Owns | Normal authorized writers |
| --- | --- | --- |
| identity | Principal identities, session verifiers, assurance and grants | Narrow identity/access use cases |
| profiles | Explicit declarations, versions and import stages | Profile/import coordinator |
| catalogue | Product/formulation identifiers, observations and grouping | Scoped catalogue ingestion and reviewed publication commands |
| evidence | Sources/claims/method revisions and publication state | Evidence review/publication use cases |
| activity | Scans, purchases, use declarations and experience feedback | Consumer activity/feedback use cases; no guest review submission |
| discovery | Comparison selections and recommendation execution references | Authorized discovery use cases |
| assistant | Conversations/messages/citations and logical inference requests | Registered-user assistant coordinator and scoped worker publication |
| processing | Durable jobs, attempts, events, idempotency and outbox | Application coordinators and lease-checked workers |
| governance | Audit, policy references, privacy operations and approved aggregates | Capability-specific governance use cases |

Schemas organize data; actual privileges/roles, trusted query paths and principal checks enforce access. There is no claim that sharing a database creates strict per-user isolation automatically. Exact grants/RLS or narrowly scoped functions need the physical database pass.
Use qualified identifiers and a controlled search path; do not interpolate schema/table names from client input.

## Runtime database roles
Propose a privileged migration owner unavailable to runtime processes. Runtime roles receive only required schema/object privileges and no broad DDL, superuser or blanket role-administration authority.
Consumer identity access must not expose the staff credential/grant store; staff analytics must not inherit raw consumer-history access. Implement this through reviewed physical separation/grants/views/policies, not through an assumed application convention alone.
Catalogue ingestion has no permission to write private profiles or approve scientific evidence. Model execution has no direct unrestricted database credential. A processing role's table privileges alone do not prove per-job ownership.
Do not create one database login per consumer. Consumer identity is a server-verified application principal, distinct from runtime database service identity.

## Authorized repository contract
A private repository method receives authorized principal context and an exact resource reference. It performs an owner-scoped query or explicitly capability-scoped staff query. Generic findById-then-trust-client-owner patterns are not acceptable.
Child references must be validated against an authorized parent; a purchase/scan, formulation/product, extraction/capture and assessment/profile pair must agree. Shared facts may be read without granting access to private corrections or consumers.
Application coordinators own cross-module transactions. Individual modules keep writes behind contracts; a transaction handle is passed through authorized repositories rather than opening independent partial commits.
Use optimistic revisions for profile, feedback and staff drafts. Stale revisions produce a typed conflict requiring refresh/reconciliation; they do not silently overwrite allergies.

## Transaction boundaries
| Command | Proposed atomic boundary | Work outside transaction |
| --- | --- | --- |
| Create durable work | Idempotency reservation, originating resource, operation/job reference | External provider calls |
| Import selected guest data | Revalidate proofs/revisions, selected data changes, resolved conflicts, migration outcome and guest-credential retirement | Preview, user decisions, expensive normalization where safe |
| Publish shared revision | Target draft revision, required distinct reviewer authorization, approved content/version, audit/outbox | Cache delivery and external notifications |
| Publish worker result | Lease/generation/cancellation/access checks, result reference, terminal operation and required outbox | Model/provider execution |
| Record purchase | Owner/target validation, dated event and idempotency outcome | UI reminder scheduling from durable event |
| Update current feedback | Registered owner, criterion/input references, immutable revision and current pointer | Any unapproved public display/aggregation |

Transactions must never wait for human input or an external inference call. Exact SQL constraints/indexes and isolation/retry behavior remain part of physical design.

## Import and concurrency
Persist a plan bound to guest and consumer principals plus source/target revisions. Resolve conflicts before committing. On commit, lock/revalidate the selected logical records in a documented order, verify nothing changed, then apply selected changes and retirement atomically.
A replay returns the recorded committed outcome after authorization checks. It cannot retire a different guest or migrate one guest into two targets. Lost responses require outcome reconciliation, not a new untracked import.
If selected records changed during preview, invalidate/replan rather than silently dropping the newly added allergy. Review collision selection does not automatically become an allergy conflict; the approved allergy gate still has its own authoritative state.
Personal deletion/retention effects remain policy-dependent; immutable provenance does not justify indefinite personal retention.

## Idempotency and outbox
Proposed uniqueness binds principal realm/reference, command/method, concrete target and idempotency key, with a digest of relevant validated content. Conflicting reuse returns a conflict; an authorized identical replay references the original durable result.
Reserve and commit with the domain effect; avoid a check-then-insert race. Do not rely on Redis alone for durable purchase/import/result deduplication. Exact replay lifetime and response retention remain R02/R04/R06.
An outbox event is committed with its originating state change. Delivery can repeat; consumers deduplicate by a stable effect reference and revalidate present eligibility. Redis pub/sub may assist observation but cannot be the only record of completed work.

## Lease and publication fencing
A worker must prove it still owns the claimed lease/generation before publishing. Heartbeat/expiry, attempt counters and result commit must be coordinated; a superseded worker cannot overwrite a newer result.
Use authoritative server/database time for lease comparisons, not a client-provided clock. Product retry budget is separate from repeated delivery or lease reclamation. Failed external calls may consume resources even when durable publication is deduplicated.

## Cache consistency
Read authoritative current revision/publication status when selecting a current shared result; cache keys identify matching versions. New selections after an evidence-withdrawal commit must not choose that withdrawn revision.
Define selection/withdrawal ordering and in-flight responses in acceptance tests; TTL alone cannot provide instantaneous global revocation. Personalized compatibility uses authorized current context rather than a shared full-response cache.
Cache invalidation follows committed outbox events. Cache outages must not create alternative authoritative product/profile records.

## Migration ownership
Keep existing catalogue migrations with their verified owner until recovered history is reviewed. Promote shared migrations deliberately with unique execution ownership; never run the same change independently through API and worker startup.
Migrations run through the controlled migration role and reviewed release procedure. Do not rewrite applied migrations, commit real dumps or generate an approved production schema from unresolved lifecycle/scoring details.

## Reference
PostgreSQL schemas/privileges: https://www.postgresql.org/docs/current/ddl-schemas.html
No database, roles, grants, RLS, migration or backup configuration is created by this document.
