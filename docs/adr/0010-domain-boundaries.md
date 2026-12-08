# Domain and dependency boundaries

Version v0.4 | Consolidated 8 December 2026 | Asia/Beirut | Design baseline; implementation pending

Status: accepted design direction in NK’s later architecture pass; implementation pending. Exact per-message approval dates are not invented.

## Decision
Use seven contexts and domain/application/infrastructure/transport layers with module-owned repositories and explicit ports.

## Reasoning and alternatives
DDD/OOP applies without a microservice per context or domain dependence on Express/SQL/provider SDKs. Physical execution roles are separate from domain ownership.

## Trace and boundaries
Read [the detailed specification](../architecture/domain-structure-v0.4.md) and [the consolidated decision register](../planning/decision-register-2026-12-08.md). No runtime dependency, database, infrastructure or external service is installed by this ADR. AM-dependent scientific/data/provider fields and unmeasured policy values remain held.
