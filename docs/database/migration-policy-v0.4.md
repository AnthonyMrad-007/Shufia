# Database migration and schema compatibility policy

Version v0.4 | Consolidated 8 December 2026 | Asia/Beirut | Design baseline; implementation pending

## Accepted tool and ownership
Use Kysely/pg for SQL access and KyselyMigrator for reviewed migrations, with a separate ordered stream and history for AppDB and CatalogueDB. Never share one migration-history authority across two unrelated connection targets. Verify any recovered catalogue migration history before bringing it into the shared stream. No new migration file or production database is created by this consolidation.

## Rules and reasoning
| Rule | Reason |
| --- | --- |
| One controlled runner per target/history | Avoid API/worker startup racing to apply the same schema change |
| Separate privileged migration credential | Runtime code does not need DDL, broad ownership or superuser access |
| Strict ordered migration discovery | Prevent reordering/silently skipping expected changes |
| Never rewrite an applied migration | History/checksums and recovery reasoning must remain reproducible |
| Compatible staged changes | Existing API/worker versions may overlap during rollout; schema change alone cannot require simultaneous global restart |
| Reviewed destructive change and rollback/recovery | Reversing DDL is not always lossless; backup/forward fix may be the honest procedure |
| Nontransactional DDL explicitly isolated | Some operations cannot run inside one migration transaction; tool/version support must be proved |
| Verify before and after | Record expected target/history/schema state and observable postconditions |

## Execution contract
Identify target database and exact reviewed migration set; check current history and required supported application versions; establish the chosen backup/recovery prerequisites; run under controlled runner/lock with the separate credential; record actual applied outcomes; verify object constraints/permissions and required query compatibility; do not start a dependent workload against an unknown partial state.

For nontransactional DDL, specify why required, lock/availability implications, exact tool execution mode, retry detection of partial completion, postcondition checks and recovery procedure. Do not assume Kysely supports every desired mode without a version-specific probe. Separate the preparatory and finalizing state if needed; never report atomic rollback where the database does not provide it.

## Folder intent
`database/migrations/app/` and `database/migrations/catalogue/` are logical planned stream paths under the existing migration root; no applied history is relocated without review. Synthetic seeds stay separate from source datasets and private user records. Research-dependent scientific columns and retained payload decisions remain conditional until the data dictionary is approved.
