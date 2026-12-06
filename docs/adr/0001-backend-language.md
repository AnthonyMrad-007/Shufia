# Backend language

Status: accepted by NK on 6 December 2026; implementation pending.
Version: v0.4.

## Context and source
The submitted Shufia_Senior_Study_Proposal.docx, sections 4 and 8, fixes Express/Node.js without selecting JavaScript or TypeScript application source. NK subsequently selected TypeScript on 6 December 2026. Preserve the submitted proposal; its private original binary is not copied into this public repository.

## Decision
Use TypeScript for new Express application/domain code on Node.js. Keep runtime validation for external JSON, provider data and configuration. Static types do not establish input trustworthiness or scientific correctness.
Existing catalogue code need not be rewritten merely to adopt the application language; inspect its actual language/build/license and migration ownership first.

## Alternatives and consequences
Plain JavaScript was considered but not selected for the new Express backend. TypeScript adds compiler/build configuration and maintenance and can expose interface mismatches before execution. Exact compiler, libraries, versions and license checks remain open.

## Implementation boundary
This records the language decision; it does not add a compiler, change dependencies, migrate code, deploy services or claim successful TypeScript builds.

## Reference
https://www.typescriptlang.org/docs/handbook/intro.html
