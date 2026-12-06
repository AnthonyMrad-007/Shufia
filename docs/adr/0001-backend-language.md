# Backend language

Status: proposed; NK answer requested on 6 December 2026, not yet recorded.
Version: v0.4.

## Context
Static checking can expose interface/type mismatches before execution; it cannot establish the correctness or trustworthiness of incoming JSON.

## Recommendation
Use TypeScript for new Express application/domain code, retaining runtime input validation. Plain JavaScript remains the alternative. Existing catalogue code need not be rewritten merely to adopt the application language; inspect its actual language/build/license first.

## Alternatives and consequences
TypeScript adds compiler/build configuration and maintenance; JavaScript has less build tooling but fewer static guarantees. Exact compiler/version/packages remain unselected.

## Decision
Pending. A recommended option or elapsed time is not approval. No dependency, credential, schema or runtime change is made by this ADR.

## Reference
https://www.typescriptlang.org/docs/handbook/intro.html
