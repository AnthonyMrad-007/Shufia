# Redis cache and limiter boundaries

Version v0.4 | Consolidated 8 December 2026 | Asia/Beirut | Design baseline; implementation pending

Status: accepted design direction in NK’s later architecture pass; implementation pending. Exact per-message approval dates are not invented.

## Decision
Use separate Redis cache and rate-limiter instances; keep private session/job/usage truth in AppDB.

## Reasoning and alternatives
One shared eviction domain risks deleting enforcement state. Cache only eligible versioned shared facts; limiter unknown fails unavailable. Exact Redis edition/license/support is not cleared by the product name.

## Trace and boundaries
Read [the detailed specification](../operations/runtime-policy-v0.4.md) and [the consolidated decision register](../planning/decision-register-2026-12-08.md). No runtime dependency, database, infrastructure or external service is installed by this ADR. AM-dependent scientific/data/provider fields and unmeasured policy values remain held.
