# Application session model

Status: proposed; NK answer requested on 6 December 2026, not yet recorded.
Version: v0.4.

## Context
The app needs revocation, gate-state checks and separate staff assurance. Meaningless tokens avoid carrying private context to the client.

## Recommendation
Use opaque Shufia tokens checked against authoritative server session state. Signed JWT access tokens plus refresh/revocation/session state remain the alternative. Google/Apple establish separate Shufia consumer sessions; staff access remains independent.

## Alternatives and consequences
Opaque sessions require an authoritative check on access. JWTs require signing-key/lifetime/revocation design and still need current-state checks for critical access. Neither choice sets session durations or proves secure implementation.

## Decision
Pending. A recommended option or elapsed time is not approval. No dependency, credential, schema or runtime change is made by this ADR.

## Reference
https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
