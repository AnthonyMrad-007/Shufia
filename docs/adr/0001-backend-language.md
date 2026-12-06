# Backend language

Status: proposed; NK answer requested on 6 December 2026, not yet recorded.
Version: v0.4.

## Context
Static checking can expose interface/type mismatches before execution; it cannot establish the correctness or trustworthiness of incoming JSON.

## Submitted proposal check, 6 December 2026
NK requested checking the original submitted Shufia_Senior_Study_Proposal.docx. Sections 4 and 8 specify Express/Node.js (also written Node.js/Express); neither selects TypeScript or JavaScript for application source code. Node.js is the runtime, so the proposal locks that stack without resolving this language choice. Do not infer a TypeScript approval or silently rewrite the submitted proposal. The private original binary is not copied into this public repository.

## Recommendation
Use TypeScript for new Express application/domain code, retaining runtime input validation. Plain JavaScript remains the alternative. Existing catalogue code need not be rewritten merely to adopt the application language; inspect its actual language/build/license first.

## Alternatives and consequences
TypeScript adds compiler/build configuration and maintenance; JavaScript has less build tooling but fewer static guarantees. Exact compiler/version/packages remain unselected.

## Decision
Pending. A recommended option or elapsed time is not approval. No dependency, credential, schema or runtime change is made by this ADR.

## Reference
https://www.typescriptlang.org/docs/handbook/intro.html
