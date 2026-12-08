# DDD, OOP, code structure and data structures

Version v0.4 | Consolidated 8 December 2026 | Asia/Beirut | Design baseline; implementation pending

## Existing repository fit
Keep `apps/mobile`, `apps/api`, `services/catalogue-worker`, `packages/contracts`, `database`, `infra` and `scripts`. Current scaffold folder names are not a delivered domain implementation. Plan new code under module-owned boundaries; do not move existing catalogue work until its language, rights and migration history are reviewed. API, worker, relay and scheduler are execution entry points around the same application rules, not independent copies of the domain model.

## Backend structure intent
```text
apps/api/src/
  bootstrap/       composition root and execution-role wiring
  config/          typed validated snapshots and narrow policy views
  modules/
    identity-access/
    consumer-profiles/
    product-knowledge/
    scanning-assessment/
    activity-feedback/
    discovery/
    ask-shufia/
      domain/          aggregates, value objects, rules and domain events
      application/     use cases, authorization, port interfaces, UnitOfWork
      infrastructure/  Kysely repositories, broker/cache/file/model adapters
      transport/       validated HTTP/event DTO mapping
  platform/        scoped runtime primitives, not a generic business logic bucket
```

This directory listing is a proposed implementation map, not files already created or a Flutter choice. Public module interfaces expose use cases/read models/events. Internal SQL/entities are not imported from another module. Dependency direction points toward domain/application ports. Expected revisions, ownership and current permission belong to application/domain contracts; Express middleware alone is insufficient for jobs and replays.

## Object responsibilities
| Candidate object/interface | Role | Why it exists |
| --- | --- | --- |
| SubjectRef, Realm, ResourceRevision, PurchaseDate | Immutable validated value objects | Prevent stringly typed owner/realm/version/date confusion |
| ConsumerProfile / DeclarationSet | Aggregate and typed answer states | Own no-weakening declaration rules and explicit changes |
| SessionFamily / SensitiveGrant | Identity aggregates | Own rotation/consumption/purpose and security revision checks |
| ScanOperation / ProductItem | Operation and independently changing children | Derive partial parent state without mixing product labels |
| PurchaseResponse / PurchaseEvent | Related activity entities | Keep idempotent answer links distinct from repeated physical purchases |
| ReviewRevision / CurrentReview | Immutable revision plus current pointer | Preserve history and optimistic edits |
| ComparisonRun / RecommendationRun | Versioned result aggregates | Tie saved facts/ranking to exact inputs and methods |
| Conversation / GenerationRequest | Ordered aggregate and admitted execution | Enforce one active generation and saved-context provenance |
| UnitOfWork / scoped Repository ports | Transaction and persistence interfaces | Coordinate one local atomic boundary without domain SQL dependencies |
| OcrPort, CataloguePort, ModelPort, EmailPort | Replaceable integration ports | Contain source contracts, rights, timeouts and failure mapping |
| JobStore, Outbox, Inbox, UsageLedger | Authoritative runtime ports | Deduplication/fencing/accounting are explicit rather than broker magic |

Do not create inheritance trees merely to demonstrate OOP. Composition, small immutable values and interfaces are preferred where responsibilities vary. An interface is useful when it defines a real boundary or test seam; avoid a redundant class for every trivial getter.

## Data structures and parallel work
| Structure | Use | Correctness condition |
| --- | --- | --- |
| FIFO pending-photo queue | At most two owner-bound local captures, one upload at a time | TTL and confirmed acceptance, not a failed transport attempt, determine removal |
| Region/item collection | At most two independent product inputs per photo | Explicit association; no cross-product text merge |
| Sets and normalized maps | Allergy accumulation, aliases, hard/soft declaration handling | None/unanswered retain typed semantics; source dictionaries reviewed |
| Redis sorted set plus Lua | Atomic rolling abuse window | One bounded atomic enforcement; unknown state does not grant unlimited work |
| Stable ordered job locks | Cancel/finish race | All competing paths share operation-first order |
| Hash/key uniqueness and inbox set | Idempotent commands/events | Fingerprint includes owner/realm/target; persistent uniqueness enforces concurrent replay |
| Versioned sequence/checkpoint log | SSE replay and security journal | Different purposes/retention; cannot substitute one for the other |
| Bounded ranking candidates / top-k | Recommendation evaluation/serving | Hard eligibility first; actual model/version recorded; algorithm selected after data review |

Parallelism is allowed across independent admitted jobs/product items within resource caps, not through uncontrolled concurrent writes to one aggregate. Distributed delivery is at least once; object locks/transactions/fences define the actual consistency boundary. See [pseudocode](../design/pseudocode-v0.4.md) and [verification](verification-matrix-v0.4.md).
