> Source snapshot captured for the meeting pack on 3 December 2026. Original document: Shufia_Architecture_Blueprint_v0.3_2026-12-03.md. Observed stored revision: 0. Historical statements about repository availability or research delivery must be read alongside the current preparation agenda. The A–G deferral governs every review recommendation.

# Shufia Architecture Blueprint
Version v0.3 | Updated 3 December 2026 | Team NK, AM and CS
Status: proposed architectural refinement built on approved technology choices. This is not a final implementation contract, physical database design or deployment approval.

## 1 Authority and design scope
The user deferred every feature-review item in Groups A–G (A1–G4, 32 items) for team decision on 3 December 2026. None of the review recommendations is adopted by this blueprint. Existing explicitly approved requirements remain in place; deferral does not cancel them.
Approved foundations: Android consumer app; Flutter/Dart; Node.js/Express; PostgreSQL; modular backend with background workers and durable database jobs; separate Redis cache and limiter instances; separate Shufia Admin mobile package on shared server infrastructure; independent staff/consumer access and mandatory staff 2FA; hybrid AI direction.
New details below are recommendations. Host sizing, provider/component selection, physical topology, timings, legal/data policies and transport remain open. Final submission remains 16 April 2027. No code, repository, deployment or runtime test is created by this document.

## 2 Runtime components and trust boundaries
| Component | Responsibility | Boundary |
| --- | --- | --- |
| Shufia app | Capture, local pending-photo storage, user input, presentation, API requests | Untrusted client; never grants itself ownership, staff privilege or scientific publication |
| Shufia Admin app | Staff presentation and capability-specific commands | Separate package; consumer credentials cannot satisfy staff authorization |
| HTTPS entry point | Encrypted entry, request size/connection limits, traffic routing | Only intended application interfaces exposed publicly |
| Express API | Input checks, identity verification, object authorization, application use cases and transactions | Owns admission and access decisions; clients do not query internal services directly |
| Worker processes | Durable asynchronous work and external-provider orchestration | Internal, narrowly scoped credentials; no public inference/admin port |
| PostgreSQL | Authoritative domain records, operation/job state, idempotency records and audit references | Durable source; private service access only |
| Redis cache | Rebuildable shared catalogue/evidence representations | Not the authority for permissions, history or scientific facts |
| Redis limiter | Distributed admission state | Separate instance from cache; quota policy parameters remain open |
| Private object storage | Original label images and generated exports if required | Objects require authorization; no public catalogue-image policy is assumed for private uploads |
| External adapters | Catalogue, email/identity, OCR/model services | Credentials held server-side; every outbound data category needs an approved policy |

Shared server means shared hosting boundary, not one process or shared credentials. API, workers, database and the two Redis instances can be separately runnable processes on the same host initially, subject to resource review. Future physical separation should preserve contracts. Hosting on one machine is a failure domain, not high availability.

## Component relationship view
```mermaid
flowchart TB
    C["Shufia Android app"] --> G["HTTPS entry"]
    A["Shufia Admin app"] --> G
    G --> API["Express modular API"]
    API --> DB[("PostgreSQL")]
    API --> RC["Redis cache"]
    API --> RL["Redis limiter"]
    API --> S["Private image storage"]
    DB -->|"Durable job records"| W["Background workers"]
    W -->|"Authorized result writes"| DB
    W --> S
    W --> X["Approved external adapters"]
```
The diagram depicts logical access, not final physical network placement. Separate Redis boxes are separate instances. Exact provider paths, upload handoff and progress transport remain deferred.

## 3 Backend module ownership
Each module owns its writes. Cross-module changes use application contracts or coordinated transactions, not ad hoc writes into another module's tables. Separate microservices are not introduced.

| Module | Owns | Calls/contracts |
| --- | --- | --- |
| Identity and Access | Principal/session references, staff capability enforcement, authentication adapters | Identity verification and authorization context; account-linking, lifetimes and recovery remain deferred |
| Profiles | Explicit declarations, profile revisions and import workflow references | Authorized profile snapshots; merge/gate policy interfaces |
| Catalogue | Product identity, identifiers, formulation versions, classification and provider mappings | Source-adapter output and reviewed catalogue commands |
| Evidence | Source references, claim versions/status and scientific rule references | Reviewed evidence bundles; publication approval policy remains deferred |
| Captures and Processing | Photo references, product-region links, extraction outputs, operations and durable jobs | OCR adapter, source resolution, operation status |
| Assessment | Assessment input references, computed result/provenance and rule-version references | Scoring and compatibility policy interfaces; no formula is invented |
| Activity | Scans, self-reported purchases and scan-to-purchase references | Authorized activity commands; repeat purchases stay separate events |
| Feedback | Experience ratings, criterion versions and current-review references | Review visibility/aggregation policy; feedback is not scientific evidence |
| Discovery | Comparison/recommendation execution records and candidate references | Catalogue grouping, eligibility and ranking policy interfaces |
| Assistant | Conversations, messages, scoped context references and model orchestration | Read-only authorized retrieval plus answer/model adapter |
| Governance and Operations | Policy versions, audit events, privacy-operation references and aggregate outputs | Approved lifecycle policies; no raw consumer-history access granted by analytics capability |

This is an ownership proposal. Exact table names and any combination/split of modules will be reviewed during database design. It is not a requirement to create one service per row.

## 4 Data classification and identity
Keep five logical areas explicit:
1. Identity/security data: provider identifiers, credential verifiers, sessions and staff permissions.
2. Shared catalogue/evidence: product/formulation versions, ingredient aliases and scientific provenance.
3. Principal-owned data: guest/consumer profiles, captures, scans, purchases, feedback, assessments and conversations.
4. Operational state: jobs, attempts, idempotency, outbox and admission/accounting references.
5. Approved aggregate outputs: bounded results from approved aggregation logic, not arbitrary personal-record queries.

A principal reference is an internal ownership abstraction, not a final decision about account linking or guest recovery. Same-email consumer and staff identities remain independent. Guest IDs are pseudonymous identifiers, not authorization credentials.
Private reads and mutations must check the requesting principal and resource relationship. Client-supplied owner IDs, role flags or publication status cannot grant authority.
PostgreSQL schemas/namespaces and database roles can support separation, but naming alone is not access enforcement. Physical constraints and any row-level security strategy require their own design.
Formulation, profile, evidence, rule and model references must make the inputs used for a result identifiable. The history presentation, retention and re-evaluation policy remain with the team.

## 5 Policy seams for all deferred decisions
Use typed internal policy interfaces rather than spreading unresolved choices across screens, controllers and SQL. Exact implementation mechanism is not selected.
| Interface | Depends on | What is intentionally not chosen |
| --- | --- | --- |
| AssessmentMethod / CompatibilityPolicy | A1–A6, G2 | Score formula, missing-data thresholds, hard/soft preference semantics, private-correction presentation |
| CaptureWorkflowPolicy / RetryPolicy | B1–B6 | Confirmation ordering, association UI, queue handoff/expiry races, retry counts interpretation and timers |
| GuestCapabilityPolicy / ImportPolicy / IdentityLinkPolicy | C1–C5 | Guest quotas, exact conflicts, merge commit/rollback, recovery and consumer-account linking |
| ComparisonPolicy / FeedbackPolicy / HistoryPolicy | D1–D4 | Slot count/persistence, versioned feedback, old-result behavior, exact activity links |
| AssistantContextPolicy / UsagePolicy | D5, G1 | Purchase-history inclusion, context bounds, rolling-window unit/budget and interruption rules |
| NotificationPolicy | E1–E3 | Timezone, aggregation, unit of one reminder and controls |
| StaffPublicationPolicy / AnalyticsPolicy | F1–F2 | Approval separation, staff bootstrap/recovery and aggregate definitions |
| ProgressDeliveryAdapter | F3 | Streaming/polling choice, replay, resume and delivery transport |
| LifecyclePolicy / MarketPolicy / SourceRightsPolicy | G1–G4 | Ages/countries, retention, lawful handling, label languages, exact redistribution rights and acceptance thresholds |

Known approved feature requirements constrain these interfaces; placeholders cannot silently broaden them. A missing policy must be reported as not configured in design/testing, not replaced by invented eligibility, evidence or consent. Draft fixtures must be labeled as examples, not production policy defaults.

## 6 Asynchronous processing design
Proposed generic server flow:
1. Validate request shape and prove ownership/permissions.
2. Ask the configured admission and feature policies whether the operation may start.
3. In one transaction, reserve idempotency and write the originating command plus durable operation/job record.
4. Return a durable operation reference after commit.
5. A worker claims a bounded lease and reads the authorized referenced inputs.
6. Worker calls the appropriate adapter with bounded resources and records provenance.
7. Before publishing, recheck relevant account/policy status and lease ownership.
8. Commit result references and operation outcome atomically; make downstream invalidation/notification work durable through an outbox.

This is an internal processing skeleton, not a choice of user-facing OCR confirmation sequence or retry/expiry semantics.
At-least-once execution is assumed; result publication must be idempotent. A crash after an external call may still consume provider resources; exactly-once billing/compute is not promised.
Idempotency identity should include actor, HTTP method, concrete target/path parameters, relevant request content and key. Replays must recheck authorization. Exact retention windows are deferred.
A photo, a product capture, an extraction and an operation are separate concepts. Their exact cardinalities and handoff rules remain B2/B5 decisions. Do not hard-code one photo equals one product.
An outbox records intended downstream work in the same commit as the source change. Delivery retries must not duplicate durable effects. Transport is still open.

## 7 Redis responsibilities
Approved: caching and rate limiting on separate Redis instances.
Proposed caching boundary: cache only reviewed shared product/evidence read models initially, keyed by relevant content version. Keep principal-owned profiles, chats and complete personalized results out of the shared cache. Validate authoritative eligibility/version before presenting content as current; this does not choose the deferred historical-result UI.
Cache TTLs, memory sizes, eviction policy and fallback limits remain operational design inputs, not fixed values here.
The limiter provides admission control; configured rolling AI allowances must not be assumed equivalent to a fixed-window request counter. Usage accounting, reservation/reconciliation, restart recovery and long-term cost ceilings require the deferred usage policy.
Redis must not be the sole source of durable jobs, ownership, purchase events or scientific publication.

## 8 Mobile structure proposal
Create separate application packages:
- apps/shufia_mobile
- apps/shufia_admin

Candidate shared Dart packages: presentation tokens/components, transport primitives, generated contract types and safe error mapping. Shared source does not share runtime tokens or staff privileges.
Each feature separates presentation/state, application use cases and API/local-storage adapters. Do not select a state-management library or final navigation layout yet.
Consumer feature boundaries: identity/onboarding, profile, capture, catalogue/detail, assessment, activity, feedback, discovery/comparison, assistant and settings.
Admin feature boundaries: staff access, catalogue commands, evidence commands, approved analytics and staff-access administration.
Client state is a local view of server state. The server owns authorization, profile conflict status and durable operation outcomes. Local state cannot mark a staff action approved.
Local pending photo storage and operation references must survive appropriate app interruptions, with lifecycle details driven by B/E/C policies. No guest recovery, cross-device policy or retention period is inferred.

## 9 Monorepo and dependency direction
Suggested repository shape:
- apps/shufia_mobile and apps/shufia_admin
- packages/mobile_ui and packages/api_contracts
- services/api/src/modules/<module>
- services/api/src/platform for database, Redis, storage and transport wiring
- services/worker for background application entry points
- services/ml for Python components only when selected tools warrant them
- contracts/openapi for the external contract source
- database/migrations and database/design
- infrastructure for deployment/network configuration
- docs/requirements, docs/architecture, docs/decisions and docs/security
- tests/contracts, tests/integration and tests/security

Dependency direction: presentation/HTTP handlers → application use cases → domain rules and internal ports. Infrastructure implements those ports; domain logic does not depend on Express request objects, Redis client APIs or provider JSON formats.
Shared modules do not bypass resource ownership checks. Node API and worker code may reuse application/domain packages without sharing unrestricted credentials.
Existing OpenAPI v0.3 is historical draft input, not a ready production baseline. Authentication, guest principals, provisional products, admin separation and capture associations need reconciliation before code generation is treated as authoritative.

## 10 External integration boundary
Provider adapters normalize external payloads into a reviewed internal shape and preserve provider/source identifiers, retrieval time and allowed provenance. Do not persist arbitrary provider payloads without rights/retention review.
AM's provider contracts and licenses choose the adapters; no provider or redistributable model is selected here.
Separate catalogue facts from evidence claims and from model-generated explanation. Model output cannot approve publication, assign permissions or mutate declarations. External text, labels and retrieved documents remain untrusted inputs.
Restrict outgoing service credentials and destinations to approved adapters; exact network controls depend on selected deployment. No direct consumer app secrets for private upstream services.

## 11 Observability and security verification design
Attach a non-sensitive correlation reference across request, operation, job and adapter call. Record lifecycle transitions, latency/failure class and policy/model/rule versions where relevant. Default logs should omit raw credentials, label images, allergies and full chatbot content.
Audit staff mutations with staff principal, capability, affected resource/revision and outcome. Audit recording is not permission to retain data indefinitely.
Proposed design verification:
- A consumer or guest cannot read another principal's private resources.
- A consumer session cannot call a staff command, even if email matches.
- A worker cannot publish after permission/policy revocation or lease loss.
- Duplicate command delivery publishes one durable result.
- Shared cache cannot leak personalized results.
- Provider timeout does not become product no-match or invented success.
- A missing policy cannot silently produce a favorable scientific/compatibility decision.
- Restore and deletion behavior need the approved lifecycle policy before final tests can be specified.

This is a verification plan, not executed evidence or a complete threat model.

## 12 What can progress and what remains blocked
Can progress as proposed design: component/trust diagrams, module responsibilities, private/shared entity boundaries, contract/error conventions, internal dependency structure, audit event schema and candidate transaction boundaries.
Can draft with explicit placeholders: conceptual ERD, migration layout, workflow pseudocode, screen-state skeletons and threat-model assets/abuse cases.
Cannot finalize while A–G are deferred: scoring results, full physical schema/constraints for imports and captures, production account linking, final screen flows, provider payload contracts, detailed recommendation eligibility, chat quota/retry behavior, notification rules, scientific publication, retention, streaming and numeric acceptance targets.
No dependent implementation should treat a placeholder as approved production behavior.

## 13 Supersession and references
The current decision register supersedes the October architecture draft's iOS scope, staff screens inside the consumer app, provisional PostgreSQL and email-code-only assumption. The old logical/API drafts are retained as historical design inputs; this document does not fix their schemas or close audit findings.
Current sources: Shufia decision register revision 8; team agenda revision 3; feature consistency review dated 1 December 2026; Chou Fiya Architecture Design Pass 02 and Logical Data/API Design v0.3 as historical inputs. Later user deferral on 3 December 2026 governs every A–G recommendation.
Next architectural artifact: conceptual entity/ownership diagram and per-module contract map, with policy-dependent relationships marked for team decision.
