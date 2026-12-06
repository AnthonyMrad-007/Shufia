# Database layout

Status: proposed; NK answer requested on 6 December 2026, not yet recorded.
Version: v0.4.

## Context
Atomic guest imports and result/outbox transactions span related module-owned data; one database keeps their transaction design simpler.

## Recommendation
Start with one PostgreSQL database, logical domain schemas and narrowly scoped runtime roles. Separate domain databases remain the alternative. Schema namespaces alone are not security boundaries.

## Alternatives and consequences
One database shares a failure/administration boundary and requires real grants/ownership enforcement. Separate databases increase operational and cross-database consistency work; do not substitute partial commits for the accepted atomic-import requirement.

## Decision
Pending. A recommended option or elapsed time is not approval. No dependency, credential, schema or runtime change is made by this ADR.

## Reference
https://www.postgresql.org/docs/current/ddl-schemas.html
