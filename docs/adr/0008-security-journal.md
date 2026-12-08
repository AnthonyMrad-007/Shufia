# Independent server security journal

Version v0.4 | Consolidated 8 December 2026 | Asia/Beirut | Design baseline; implementation pending

Status: accepted design direction in NK’s later architecture pass; implementation pending. Exact per-message approval dates are not invented.

## Decision
Use protected append-only segmented server journal with intent/completion, canonical JSON, keyed chain and trusted checkpoints outside DB restore.

## Reasoning and alternatives
Database audit alone rolls back with the database. Chaining does not establish tail completeness or survive host+keys compromise; journal durability/backup/checkpoint deployment remains verified work.

## Trace and boundaries
Read [the detailed specification](../security/security-journal-v0.4.md) and [the consolidated decision register](../planning/decision-register-2026-12-08.md). No runtime dependency, database, infrastructure or external service is installed by this ADR. AM-dependent scientific/data/provider fields and unmeasured policy values remain held.
