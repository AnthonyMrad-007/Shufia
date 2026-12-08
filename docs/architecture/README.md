# Architecture specification index

Version v0.4 | Consolidated 8 December 2026 | Asia/Beirut | Design baseline; implementation pending

Current approved design consolidation through 8 December 2026. The previous 6 December specification remains in Git history; its older proposed values are not current. Read [decisions/reasoning](../planning/decision-register-2026-12-08.md) and [source reconciliation](../planning/source-reconciliation-2026-12-08.md) for authority.

| Specification | Purpose |
| --- | --- |
| [runtime-spec](runtime-spec-v0.4.md) | Runtime, queues and context map |
| [domain-structure](domain-structure-v0.4.md) | DDD/OOP, ports and backend structure |
| [session-access-spec](session-access-spec-v0.4.md) | Identity, staff and fresh-proof access |
| [session-lifecycle](session-lifecycle-v0.4.md) | Mobile session clocks/rotation/weekly continuity |
| [data-access-spec](data-access-spec-v0.4.md) | SQL ownership and atomic boundaries |
| [durable-work](durable-work-v0.4.md) | Acceptance, attempts, cancellation and usage |
| [http-contracts](http-contracts-v0.4.md) | QUERY, validation, problems and SSE |
| [identity-email](identity-email-v0.4.md) | Fifth queue and dispatch-time proof lifecycle |
| [ml-assessment](ml-assessment-v0.4.md) | Score/ML/assistant boundaries and research holds |
| [mobile-flows](mobile-flows-v0.4.md) | Frontend functional flows; Flutter implementation TBD |
| [verification-matrix](verification-matrix-v0.4.md) | Planned evidence, not passed runtime tests |

Also read [database](../database/schema-design-v0.4.md), [pseudocode](../design/pseudocode-v0.4.md), [threat model](../security/threat-model-v0.4.md), [journal](../security/security-journal-v0.4.md) and [recovery](../operations/recovery-v0.4.md). No runtime/dependency/deployment change is introduced by this specification set.
