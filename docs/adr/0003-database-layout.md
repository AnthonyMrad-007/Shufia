# Database layout

Status: accepted by NK on 6 December 2026; implementation pending.
Version: v0.4.

## Decision
Use two logical databases within the approved PostgreSQL direction:

1. Application database: identity, sessions, user activity, private application data and application runtime/operational state.
2. Catalogue database: shared catalogue data.

This supersedes the earlier unapproved one-database recommendation. It does not require two physical PostgreSQL servers or hosts; placement, capacity and connection configuration remain open.

## Consequences
Keep identity, profile/import, private histories, reviews, private provisional products, jobs, quota/accounting references, conversations and notifications in the application database. Guest imports can remain atomic there without mutating catalogue records.
Catalogue identities/formulation versions are cross-database references, not native foreign keys. Resolve and version them through an explicit application contract; do not assume an ordinary cross-database join or transaction.
Shared publication and app-side audit/job outcomes need idempotent coordination and reconciliation rather than pretending both databases commit atomically.
Placement of shared scientific evidence/method registries is a further design detail; the catalogue-side placement proposed in the data specification is not separately approved by this decision.

## Alternatives
A single database with schemas/roles was proposed but not selected. Separate databases for each application domain are not requested; identity, activity and runtime remain together.
Two logical databases may share a server, but still require separate connection targets and explicit role privileges. This decision alone does not prove isolation against a privileged host/database administrator.

## Reference
https://www.postgresql.org/docs/current/ddl-schemas.html
No database, migration, grants, deployment or data import is created by this ADR.
