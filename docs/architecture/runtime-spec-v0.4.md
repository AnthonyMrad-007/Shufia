# Runtime, domains and trust boundaries

Version v0.4 | Consolidated 8 December 2026 | Asia/Beirut | Design baseline; implementation pending

## Accepted topology and why
Use a modular TypeScript Express API and independently runnable background workers, relay and scheduler. Logical process separation demonstrates distributed delivery and supports different privileges/concurrency without requiring a microservice for every domain. One physical server is an initial budget possibility, not a measured capacity or high-availability guarantee.

```mermaid
flowchart TD
  C["Consumer mobile"] --> G["HTTPS gateway"]
  A["Admin mobile"] --> G
  G --> API["Express API"]
  API --> APP["AppDB"]
  API --> CAT["CatalogueDB"]
  APP --> RELAY["Outbox relay"]
  RELAY --> MQ["RabbitMQ"]
  MQ --> W["Scoped workers"]
  W --> APP
  W --> CAT
  API --> CACHE["Catalogue Redis"]
  API --> LIMIT["Limiter Redis"]
  W --> STORE["Private files"]
```

Connections in this diagram describe allowed logical dependencies, not blanket credentials. Not every worker may connect to every store. Catalogue-only ingestion never gains AppDB private-profile access. Model execution receives bounded job inputs through an adapter, not arbitrary SQL/network authority. The gateway is the only public ingress; DB/broker/cache/file services stay private.

## Seven bounded contexts
| Context | Owns | Public application responsibilities |
| --- | --- | --- |
| IdentityAccess | Consumer/staff/guest identities, credentials, sessions, grants, restricted identity workflows | Authenticate, prove freshness, authorize realm, revoke, invite/recover, retire guest |
| ConsumerProfiles | Explicit declarations, answer states and personalization revisions | Complete onboarding, resolve conflicts, update expected revision, prepare/commit import |
| ProductKnowledge | Shared product/formulation/source/evidence revisions and review/publication | Resolve candidates, return eligible sourced facts, version/review drafts, publish/withdraw |
| ScanningAssessment | Capture/item input versions, scan runs and assessment artifacts | Accept capture, confirm text, assess, expose independent item state |
| ActivityFeedback | Purchase responses/events, tried state and review revisions | Record/correct purchase, edit feedback, keep formulation/provenance references |
| Discovery | Two-slot selections, comparison runs, saved recommendation executions/pages | Validate group, apply hard eligibility, rank with actual model/method, explicit reassessment |
| AskShufia | Conversation ordering, generation requests, retrieved context and saved output | Read-only assistant generation, cancellation and usage-linked result retrieval |

Supporting runtime, notification, bootstrap, audit and operations facilities cross-cut these contexts through explicit ports. They do not own scientific conclusions or private business data simply because they can deliver jobs.

## Queue families and privilege
| Queue | Expected work | Additional boundary |
| --- | --- | --- |
| scan.jobs | Decode/OCR/assessment stages | Isolated decoder gets only its file/scratch, no credentials/network; two product regions cannot mix |
| recommendation.jobs | Comparison/recommendation runs where inference is required | Read authorized snapshots; cannot weaken hard exclusions |
| assistant.jobs | One admitted generation per conversation | Typed retrieval only; bounded context/output; no business mutation tools |
| notification.jobs | Approved reminder/result/engagement delivery intents | Revalidate current preference, target, endpoint and suppression; cannot issue identity proofs |
| identity-email.jobs | Eligible verification/reset/invitation/recovery email dispatch | Narrow issue-proof capability; no role/password/account transition permission |

PostgreSQL stores authoritative operation, attempts, fences, idempotency and accounting. RabbitMQ delivery is at least once. Use local transactional outbox, publisher acknowledgement, stable event IDs and consumer inbox/effect deduplication. A publish acknowledgement is not proof a business job completed. Exact broker topology, durable queue settings, TTLs, dead-letter policy and service versions require implementation/rights/capacity review.

## Request and observation model
Short safe lookups use request/response. Long commands return a durable accepted receipt after commit; the app later observes saved status/results through read endpoints and authenticated foreground SSE. SSE is not a job queue or authority cache. Disconnection does not cancel accepted work or regenerate a reply. Notification delivery is optional convenience, not the only way a user can retrieve completion.

## DDD and OOP implementation intent
The [domain structure](domain-structure-v0.4.md) maps aggregates/value objects/interfaces and course principles. Domain logic does not import Express, pg, Kysely, Redis, RabbitMQ or provider SDKs. Application services coordinate ports and transactions; infrastructure implements adapters; transport validates and maps errors. Keep seven context boundaries inside a modular application; queue workers are execution roles, not a reason to duplicate business rules.

## Failure and deployment limits
Read [failure/recovery](../operations/recovery-v0.4.md) and [runtime policy](../operations/runtime-policy-v0.4.md). A single-host layout does not survive full host loss without an independent destination; a privileged host compromise crosses logical boundaries. No Docker/server/proxy setup or mandatory dependency is installed by these documents. Existing Compose is historical scaffold and does not implement this full topology.
