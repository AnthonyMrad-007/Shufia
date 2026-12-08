# SQL access and migration ownership

Version v0.4 | Consolidated 8 December 2026 | Asia/Beirut | Design baseline; implementation pending

Status: accepted design direction in NK’s later architecture pass; implementation pending. Exact per-message approval dates are not invented.

## Decision
Use Kysely plus pg and UnitOfWork; independent KyselyMigrator streams/history per database, strict order and no startup auto-migration.

## Reasoning and alternatives
Explicit SQL and transaction ownership fit DDD boundaries; migration roles stay separate from runtime. Exact versions and special nontransactional execution mode must be verified.

## Trace and boundaries
Read [the detailed specification](../architecture/data-access-spec-v0.4.md) and [the consolidated decision register](../planning/decision-register-2026-12-08.md). No runtime dependency, database, infrastructure or external service is installed by this ADR. AM-dependent scientific/data/provider fields and unmeasured policy values remain held.
