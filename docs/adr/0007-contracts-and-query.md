# Validated contracts and bounded QUERY

Version v0.4 | Consolidated 8 December 2026 | Asia/Beirut | Design baseline; implementation pending

Status: accepted design direction in NK’s later architecture pass; implementation pending. Exact per-message approval dates are not invented.

## Decision
Use strict JSON Schema 2020-12/Ajv plus OpenAPI/AsyncAPI; bounded safe read-only QUERY where specified.

## Reasoning and alternatives
No automatic coercion/default/unknown removal. QUERY support must be probed end to end; fallback is a separate evidence-backed change, not assumed.

## Trace and boundaries
Read [the detailed specification](../architecture/http-contracts-v0.4.md) and [the consolidated decision register](../planning/decision-register-2026-12-08.md). No runtime dependency, database, infrastructure or external service is installed by this ADR. AM-dependent scientific/data/provider fields and unmeasured policy values remain held.
