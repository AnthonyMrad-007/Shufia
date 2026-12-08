> **Historical / superseded detail — 8 December 2026.** This is the initial scaffold architecture, not the complete accepted two-database/RabbitMQ/runtime design. See [current specification](architecture/README.md). The original text below is retained for traceability, not new approval.

# Architecture

Flutter calls the Express API. The API owns authorization and application access. PostgreSQL is the persistent authority. Redis holds disposable cache and rate-limit state. A separate catalogue worker performs approved background collection and imports.

User account/allergy/history access and catalogue publication use separate boundaries. External catalogue providers never receive private profiles for lookup.

The mobile client must not connect directly to PostgreSQL or hold provider secrets. The worker and API use separate runtime configuration. Keep catalogue provenance, source versions, license restrictions, conflicting variants and review state.

This is the agreed direction, not a claim that these components are implemented. Add architecture decisions under docs/adr when choices are made.

## Post-response refinement

Read [current baseline v0.4](planning/current-baseline-v0.4.md), [logical design](planning/database-logical-design-v0.4.md) and [HTTP/SSE design](planning/http-sse-design-v0.4.md). HTTP/SSE is the recorded initial direction; PostgreSQL job state remains authoritative. Exact replay/authentication/cancellation and quota details are proposed engineering work. Cache and limiter are intended as separate Redis instances; the current development scaffold is not changed by these design documents.
