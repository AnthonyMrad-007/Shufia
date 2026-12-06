# Shufia data access and transaction specification

Version v0.4 | Architecture refinement dated 6 December 2026
Status: NK accepted the two-database boundary in ADR 0003 on 6 December 2026. The domain namespaces, privilege layout and cross-database mechanics below are proposed engineering details.

## Database boundary and candidate namespaces
| Database | Namespace | Owns |
| --- | --- | --- |
| Application | identity | Principal identities, session verifiers, assurance and grants |
| Application | profiles | Explicit declarations, versions and import stages |
| Application | activity | Scans, dated purchases, use and experience feedback |
| Application | private_inputs | Private provisional products, captures and extraction versions |
| Application | discovery | Owned comparison selections and recommendation executions |
| Application | assistant | Conversations, citations and logical inference/usage references |
| Application | processing | Durable jobs, attempts, events, idempotency and app outbox |
| Application | governance | Audit, policy references, privacy operations, scheduling and approved aggregates |
| Catalogue | catalogue | Shared products, formulation versions, ingredient mappings, identifiers and source observations |
| Catalogue, proposed placement | evidence | Shared source/claim revisions and rights/provenance; method-registry placement still needs review |

The two databases may initially share a PostgreSQL cluster/host; they are separate connection targets. Domain schemas and roles can still organize/enforce allowed service access inside each. Schema names alone do not enforce isolation. Use qualified identifiers and a controlled search path; never interpolate schema/table names from client input.
No consumer identities, allergy profiles, private histories or private corrections belong in the shared catalogue database. Catalogue-only ingestion credentials must not gain application-database access.

## Cross-database reference contract
Store stable catalogue product/formulation/version references in owned application records. A catalogue reference is not a native cross-database foreign key. Validate relationships through the catalogue adapter and retain enough rights-permitted provenance for historical results.
Do not copy an entire upstream catalogue into the application database to simulate a join. Minimal fact snapshots, if needed for reproducibility/display, require the source-rights and retention policy; references alone may become unavailable and must not be portrayed as verified current facts.
Guest import commits selected private data and guest-credential retirement solely in the application database. It does not rewrite shared catalogue identities as a side effect.
Shared publication uses an app-side authorized command/audit intent, an idempotent catalogue-side revision/command receipt and a reconciled app-side outcome. A lost response must be recovered through the same command identity, not a second publication. Catalogue content and application outcome/audit do not share a simple local transaction.
Exact authorization timing, cancellation, withdrawal/in-flight ordering and reconciliation between those commits still need the command-protocol pass; do not claim zero cross-database races are solved here.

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
| Import selected guest data | Application DB: revalidate proofs/revisions, selected private changes, resolved conflicts, migration outcome and guest-credential retirement | Preview, user decisions, expensive normalization where safe |
| Publish shared revision | Catalogue-side content/version and idempotent receipt/outbox; separate application-side command/audit/outcome | Reconciliation across both commits; not one cross-database transaction |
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
Each database's outbox event is committed with its own originating state change. A logical event spanning databases needs an explicit reconciliation protocol. Delivery can repeat; consumers deduplicate by a stable effect reference and revalidate present eligibility. Redis pub/sub may assist observation but cannot be the only record of completed work.

## Lease and publication fencing
A worker must prove it still owns the claimed lease/generation before publishing. Heartbeat/expiry, attempt counters and result commit must be coordinated; a superseded worker cannot overwrite a newer result.
Use authoritative server/database time for lease comparisons, not a client-provided clock. Product retry budget is separate from repeated delivery or lease reclamation. Failed external calls may consume resources even when durable publication is deduplicated.

## Cache consistency
Read authoritative current revision/publication status when selecting a current shared result; cache keys identify matching versions. New selections after an evidence-withdrawal commit must not choose that withdrawn revision.
Define selection/withdrawal ordering and in-flight responses in acceptance tests; TTL alone cannot provide instantaneous global revocation. Personalized compatibility uses authorized current context rather than a shared full-response cache.
Cache invalidation follows committed outbox events. Cache outages must not create alternative authoritative product/profile records.

## Migration ownership
Keep separate migration execution/history and recovery procedures for the application and catalogue databases. Keep existing catalogue migrations with their verified owner until recovered history is reviewed. Promote shared migrations deliberately with unique execution ownership; never run the same change independently through API and worker startup.
Migrations run through the controlled migration role and reviewed release procedure. Do not rewrite applied migrations, commit real dumps or generate an approved production schema from unresolved lifecycle/scoring details.

## Reference
PostgreSQL schemas/privileges: https://www.postgresql.org/docs/current/ddl-schemas.html
No database, roles, grants, RLS, migration or backup configuration is created by this document.
