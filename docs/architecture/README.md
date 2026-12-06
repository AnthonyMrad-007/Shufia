# Shufia architecture specification

Version v0.4 | Architecture refinement dated 6 December 2026

This extends [current baseline](../planning/current-baseline-v0.4.md) and the [recorded decisions](../planning/decision-reconciliation-v0.4.md). Product directions remain attributed to the source records. This package proposes engineering detail; it does not implement or deploy services.

## Specification map
1. [Runtime and module boundaries](runtime-spec-v0.4.md)
2. [Identity, sessions and request access](session-access-spec-v0.4.md)
3. [Data access and transaction specification](data-access-spec-v0.4.md)
4. [Architecture verification matrix](verification-matrix-v0.4.md)
5. [Session lifecycle and mobile behavior](session-lifecycle-v0.4.md)

## Decision candidates discussed with NK
- [ADR 0001: backend language](../adr/0001-backend-language.md)
- [ADR 0002: application session model](../adr/0002-application-sessions.md)
- [ADR 0003: database layout](../adr/0003-database-layout.md)

ADR 0003 records NK's accepted two-database boundary dated 6 December 2026: identity/activity/runtime together, catalogue separate. ADR 0002 now records NK's accepted opaque tokens and weekly password prompts, also dated 6 December. ADR 0001 records NK's accepted TypeScript choice for new Express backend code. NK also accepted multiple device sessions with independent weekly timers and offline captures while weekly sign-in is due. Default recommendations are not approvals. Separate consumer/staff runtime profiles below are also a proposed refinement of the approved shared-server/separate-access requirement, not a newly approved deployment.
All three ADR directions are accepted; their implementation is pending. The weekly prompt interval, device scope, offline-capture allowance and provider sign-in for Google/Apple accounts are accepted; other session/token lifetimes, exact provider reauthentication mechanics, libraries, resource sizes, scoring rules, personal-data retention, providers and deployment hosts remain open.

## Source and precedence
Base: PR #2 at a3005de04fe9a365d6135f170be65c23a7982d6c. AM responses/handoff/notification extension are preserved. Existing monorepo paths stay intact; names of future runtime components below are design identifiers.
Historical v0.3 snapshots remain provenance. R01–R10 research/operational dependencies still apply. Their absence must not be replaced with permissive production defaults.

## Primary design references
- TypeScript handbook: https://www.typescriptlang.org/docs/handbook/intro.html
- OWASP session management: https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
- PostgreSQL schemas and privileges: https://www.postgresql.org/docs/current/ddl-schemas.html
These inform engineering recommendations; they are not product approval, exact-version license clearance or security test results.
