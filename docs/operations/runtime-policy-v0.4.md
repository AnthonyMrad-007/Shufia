# Configuration, observability and bounded resources

Version v0.4 | Consolidated 8 December 2026 | Asia/Beirut | Design baseline; implementation pending

## Configuration ownership
Load and validate an immutable versioned configuration snapshot at composition/bootstrap. Each module/role sees only its required policy view. Reject unknown/invalid mandatory fields, unsafe paths and inconsistent limits before readiness. Secret provider resolves configured allowlisted references; request payloads never select arbitrary key/file names. Purpose keyrings carry versions and bounded overlap/retirement policy; ordinary restart neither regenerates authority keys nor changes recovery generation.

Missing mandatory authority/storage/journal capability makes the affected role unready. Missing explicitly optional integration disables that feature and surfaces unavailable rather than inventing a result. Exact implementation tool and deployment secret store remain team TBD.

## Approved fixed values versus measured policy
Fixed: two pending photos/device, up to two products/photo, unaccepted capture 24 hours, one initial plus three transient per-product retries, one-hour registered access, 30-day consumer refresh inactivity, weekly per-device qualifying proof with active-use deferral, sensitive window max five minutes, staff 15-minute inactivity/eight-hour absolute session.

Do not reopen those as arbitrary configuration defaults. Remaining resource/security numbers require a policy matrix with evidence: upload bytes/dimensions/decode pixels/output, CPU/memory/scratch, stage/workflow TTL, per-workload concurrency, lease/heartbeat/retry/backoff, outbox/disk capacity, shutdown deadline, rate-limit keys/windows, cache TTL/memory/eviction, SSE replay/buffer/connection limits, identity proof/resend/sibling/code counts, model/context/output/allowance budgets, logging/metrics retention and alerts. Retention also requires privacy review; measurement alone does not justify keeping personal data.

## Redis policies
Cache and limiter are separate instances/privilege/memory domains. Cache holds eligible published shared facts with revision-aware keys and bounded DB fallback; no globally shared profile/chat/personal compatibility responses. Invalidation follows committed changes; current selection/withdrawal eligibility needs authoritative checks, not TTL faith.

Limiter uses sorted sets and atomic Lua rolling-window enforcement with bounded memory and safe keys. Known exceedance yields 429; unknown required enforcement yields 503. Restart/state loss must not silently grant unlimited requests. AppDB usage reservations/ledger remain durable assistant/resource truth, separate from transient abuse limits. Redis edition/version/license/support review is still O06; no source-available edition is implicitly cleared.

## Observability
Pino structured logs and prom-client/Prometheus metrics are conditionally selected subject to exact version/advisory/license/resource checks. Allowlist request/operation/job correlation metadata only where needed; omit passwords/tokens/proofs, names/emails, declarations, labels, chat/body content and sensitive URL query strings. Metrics must not use account/product/operation IDs as labels. Low-cardinality workload/status/error classes support rates/latency without per-user series explosion.

Critical audit and the protected journal are separate from diagnostics; losing ordinary log export is not proof to lose business data or bypass authority. Dashboard product, local retention, alert thresholds/destination and actual overhead remain O10. No paid monitoring service is required or enabled.

## Shutdown and readiness
On SIGTERM mark the role unready, stop new accepts/claims/scheduling as appropriate, drain bounded current work, keep required DB/broker connections until their dependent work is finished and preserve uncertain attempts for reconciliation. Do not publish fake cancellation/success merely because the process is exiting. Fatal invariant/error requires controlled restart, not continuing in unknown state. Ordinary restart does not revoke every consumer by advancing recovery generation; recovery generation changes belong to the restore/security procedure.
