# Two logical PostgreSQL databases

Version v0.4 | Consolidated 8 December 2026 | Asia/Beirut | Design baseline; implementation pending

Status: accepted by NK on 6 December 2026; implementation pending.

## Decision
AppDB owns identities, private user activity and application runtime. CatalogueDB owns shared product knowledge. Two logical connection targets may share one physical PostgreSQL host; no extra server is required by the decision. A single database suggestion and per-domain database fragmentation were not selected.

## Reasoning and consequences
Guest import, purchase-response and private runtime transactions remain atomic in AppDB. Catalogue-only ingestion cannot gain private profile access. Cross-database references are not native foreign keys and shared publication is not one ordinary transaction: use local receipts/outboxes and explicit reconciliation. Shared ingredient/nutrition/evidence detail remains AM/team-dependent.

Use Kysely/pg and separate strict KyselyMigrator histories/credentials as accepted later. See [data access](../architecture/data-access-spec-v0.4.md), [schema design](../database/schema-design-v0.4.md), [migrations](../database/migration-policy-v0.4.md) and [decision register](../planning/decision-register-2026-12-08.md). No live database, DDL or privilege configuration is created here.
