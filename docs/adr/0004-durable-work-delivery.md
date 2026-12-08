# Durable work delivery

Version v0.4 | Consolidated 8 December 2026 | Asia/Beirut | Design baseline; implementation pending

Status: accepted design direction in NK’s later architecture pass; implementation pending. Exact per-message approval dates are not invented.

## Decision
Use RabbitMQ for delivery with PostgreSQL authoritative operation/job/attempt/idempotency/usage/outbox state, not broker-only truth.

## Reasoning and alternatives
Kafka and PostgreSQL-only dispatch were candidates. RabbitMQ is accepted for this design; exact version/license/topology require review. At-least-once delivery requires deduplication/fences and cannot guarantee external inference exactly once.

## Trace and boundaries
Read [the detailed specification](../architecture/durable-work-v0.4.md) and [the consolidated decision register](../planning/decision-register-2026-12-08.md). No runtime dependency, database, infrastructure or external service is installed by this ADR. AM-dependent scientific/data/provider fields and unmeasured policy values remain held.
