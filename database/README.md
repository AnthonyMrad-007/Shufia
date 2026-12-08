# Database

Accepted design uses two logical PostgreSQL databases: AppDB for identity/private activity/runtime and CatalogueDB for shared catalogue. Read [schema design](../docs/database/schema-design-v0.4.md), [transaction specification](../docs/architecture/data-access-spec-v0.4.md) and [migration policy](../docs/database/migration-policy-v0.4.md).

Keep separate ordered KyselyMigrator streams/history and privileged runners per database; no API/worker startup auto-migration. Planned stream subfolders are app and catalogue under migrations, subject to recovered-history review. Seeds are synthetic development fixtures only. No live schema, new migration, dataset or private records are created by this documentation change.
