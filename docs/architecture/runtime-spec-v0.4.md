# Shufia runtime and module specification

Version v0.4 | Architecture refinement dated 6 December 2026
Status: proposed engineering specification. Stack, separate admin access and durable jobs are recorded directions; process/profile allocation and interfaces below need review.

## Runtime inventory
| Runtime identifier | Responsibility | Excluded authority |
| --- | --- | --- |
| ingress | HTTPS entry, bounded connections/requests, route to intended API profile | Does not infer consumer/staff identity from an app header |
| api-consumer | Guest/consumer authentication and application commands | No staff route/capability grant solely from consumer credentials |
| api-staff | Staff authentication/2FA and capability-specific review/admin commands | No generic consumer-history/email browsing |
| worker-catalogue | Approved catalogue ingestion/normalization and refresh | No private profiles, scoring policy approval or automatic scientific publication |
| worker-processing | OCR/ranking/chat orchestration, durable result publication | No unreviewed external personal-data transfer or staff grants |
| model-runtime | Optional isolated local model/OCR execution if selected tools require it | No unrestricted database credentials, role changes or model-controlled mutations |
| notification-runner | Validate approved notification intents and deliver permitted generic payload | No inferred allergy/purchase claims; no campaign enabled in this pass |
| application-database | Identity, private activity and application runtime/operational records | Not publicly reachable from mobile |
| catalogue-database | Shared catalogue identities/formulations/source facts | Separate database connection and privilege boundary; no private profiles |
| redis-cache | Rebuildable reviewed shared read representations | Not the authority for ownership, ingredients or private context |
| redis-limiter | Distributed admission state, separately managed from cache | Not the only durable AI usage/cost record |
| private-storage | Authorized photos/exports and controlled service access | No public access to private captures |
| migration-runner | Controlled one-shot schema evolution | Credentials never used for normal application traffic |

api-consumer and api-staff are proposed runtime profiles of the same modular codebase, not a new microservice fleet. They can share a host/database while using distinct route allowlists, process credentials and deployment configuration. This reduces some shared-process exposure; it does not isolate a compromised host or privileged database administrator.
A single-process alternative must explicitly document its larger shared-secret/blast-radius boundary. The approved separate app packages alone do not decide which process topology is selected.

## Logical topology
```mermaid
flowchart TB
    C["Shufia app"] --> I["HTTPS ingress"]
    A["Shufia Admin"] --> I
    I --> P["Consumer API profile"]
    I --> S["Staff API profile"]
    P --> D[("Application database")]
    S --> D
    P --> K[("Catalogue database")]
    S --> K
    D --> W["Scoped worker runtimes"]
    W --> K
    W --> X["Approved adapters and model runtime"]
```
The two database nodes are accepted logical boundaries, not a requirement for two physical hosts. Catalogue reads and reviewed writes use distinct allowed service roles; cross-database publication is coordinated, not locally atomic. The diagram omits Redis/storage for readability. It does not assign hosts, public database ports or permission to connect a model to PostgreSQL.

## Code boundaries
Retain apps/api as the API root. Each domain module exposes use-case interfaces; HTTP controllers map transport inputs/errors and do not contain scientific methods, SQL ownership logic or model prompts inline.
Proposed dependency order: transport handler -> application use case -> domain rules/ports; repositories/adapters implement ports. Runtime composition supplies dependencies. Workers reuse authorized application use cases rather than bypassing invariants with arbitrary SQL.
Shared packages may contain contract types and non-sensitive value objects. Do not create a shared repository that lets every module write every table without explicit ownership.
TypeScript for new Express application/domain code is accepted in ADR 0001; no compiler/dependency changes are included.

## Inbound request lifecycle
1. Establish transport limits and correlation reference; validate the route and basic request shape.
2. Verify the session/identity evidence and derive a server-owned principal context.
3. Apply principal realm, assurance, onboarding/conflict gate and capability policy.
4. Check relevant admission limits, input/resource limits and semantic validation.
5. Scope every private resource reference to the authorized principal or specific staff capability; reject cross-owner parent/child links.
6. Execute the domain use case and its transaction boundary.
7. Serialize a typed authorized response or safe error. Do not echo secrets/provider stack traces.
Rate-admission and object checks may need route-specific ordering; no private read or expensive external work may precede required authorization. All instances use the same authoritative policies; app-supplied role/owner fields grant nothing.

## Internal job boundary
The API commits an operation/job reference with originating changes. A worker claims a lease/generation, retrieves permitted referenced inputs and publishes under the same business rules. Queue delivery is at-least-once; idempotency applies to durable effects.
Every publication rechecks lease, cancellation and current permission/policy state. Job payloads should carry references, not copied session tokens or full unbounded private histories. SQL/domain roles alone do not enforce per-job principal ownership; the loader and final physical access strategy must do that.
One initial attempt plus three transient product retries remains recorded policy. Crash recovery, adapter retries and manual retry must not reset or multiply the application budget. Timeout/backoff and quota values remain R04/R06.

## Lifecycle and health
Liveness indicates the process/event loop is functioning. Readiness indicates its required configuration and dependencies permit its intended operation. Do not report healthy inference merely because the HTTP listener is alive.
On shutdown: stop new admission, drain bounded in-flight work, record durable state, and release/expire worker leases safely. Do not claim graceful completion if an external model is still running.
Health endpoints return non-sensitive status; detailed dependency topology, credentials and raw errors stay internal. Exact probe/timeout values and shutdown budgets require deployment measurements.

## Failure matrix
| Failure | Proposed response | Authority preserved |
| --- | --- | --- |
| Cache unavailable | Bounded authoritative read fallback if capacity permits; otherwise unavailable | No stale private/current result fabricated |
| Limiter unavailable | Reject new protected/expensive work; avoid unlimited admission | Outage distinct from known quota exceeded |
| PostgreSQL unavailable | Reject authoritative reads/writes and new durable jobs | No Redis-only purchase/job/permission authority |
| Image store unavailable | Do not acknowledge a completed acceptance if required bytes are not durably available | Client cannot free slot on a false acknowledgement |
| Catalogue provider timeout | Typed dependency failure; permitted retries within policy | Not a confirmed no-match |
| Model timeout | Persist typed progress/failure and attempts; retain permitted partial state | No invented scientific output |
| SSE disconnect | Resume observation of durable operation/message | No new inference just to reconnect |
| Worker crashes after external call | Lease recovery and duplicate-safe publication | External repeated compute/cost remains possible |
| Notification provider unavailable | Revalidate and retry only while intent remains eligible | No stale catch-up burst or leaked details |

## Configuration and release boundaries
Separate typed non-secret configuration, secret references and product-policy versions. Settings include admission classes, provider allowlists, byte/concurrency limits, retry timers, session policy IDs and replay retention; unknown values remain open, not unlimited.
Keep development/staging/production credentials and datasets separate. Do not declare production readiness from the current development Compose file, which still has one Redis instance. No Compose/runtime modification or host provisioning is done here.
Pin and review actual images/libraries when selected, including licenses. Promote identifiable artifacts/migrations from reviewed commits; do not depend on untracked server edits. Backend changes must account for installed older Android app contracts.
