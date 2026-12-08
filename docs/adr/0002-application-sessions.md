# Opaque application sessions and periodic verification

Version v0.4 | Consolidated 8 December 2026 | Asia/Beirut | Design baseline; implementation pending

Status: opaque session direction accepted by NK on 6 December 2026; later lifecycle refinements accepted in the subsequent design conversation; implementation pending.

## Decision
Opaque Shufia access/refresh tokens checked against current AppDB authority. One-hour registered access, 30-day consumer refresh inactivity and independent weekly qualifying proof per device. Defer the weekly prompt through ongoing active use until next opening/return. Silent refresh/reconnect/another device do not reset it. Provider users reverify with Google/Apple, without mandatory Shufia password; actual fresh-proof guarantees require verification. Offline captures while due retain two-photo/24-hour limits; authenticated upload waits for proof.

Sensitive consumer management requires fresh password/passkey/eligible provider proof and a purpose-bound grant at most five minutes; ordinary token alone is insufficient. Staff remains separate, password plus staff passkey, 15-minute inactivity/eight-hour absolute session. Local biometric access alone is not a server freshness assertion.

## Rationale and supersession
Opaque stateful authority makes revocation/gates/current roles explicit and keeps private information out of client-readable session claims. JWT access was discussed but not selected; provider protocol tokens can still have provider-defined format. The former 15-minute consumer token/hard weekly refresh cutoff was a proposal superseded by later continuity approvals.

See [access](../architecture/session-access-spec-v0.4.md), [lifecycle](../architecture/session-lifecycle-v0.4.md) and [decision register](../planning/decision-register-2026-12-08.md). No authentication implementation or provider/security test is claimed.
