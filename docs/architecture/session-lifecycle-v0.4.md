# Session lifecycle and mobile continuity

Version v0.4 | Consolidated 8 December 2026 | Asia/Beirut | Design baseline; implementation pending

This current specification replaces the former 15-minute consumer access and hard weekly refresh-cutoff proposals in the prior branch. Read [identity/access](session-access-spec-v0.4.md) and the [decision register](../planning/decision-register-2026-12-08.md). All durations below are design-approved unless explicitly marked TBD.

## Independent clocks
| Clock | Value / meaning | What does not extend it |
| --- | --- | --- |
| Registered access | One hour | Normal reads do not mutate token expiry |
| Consumer refresh inactivity | 30 days under the accepted activity policy | No artificial keepalive merely to keep the user logged in |
| Consumer weekly verification | Seven days from qualifying fresh proof, per device/session; defer while actively using the same session until next opening/return | Silent refresh, SSE reconnect or another device’s proof |
| Sensitive feature grant | At most five minutes for the bound purpose; relock on leaving/backgrounding | General activity, unrelated proof or an ordinary token |
| Staff inactivity | 15 minutes of no qualifying deliberate activity | SSE, polling, refresh and machine heartbeat |
| Staff absolute session | Eight hours | Any activity or return passkey ceremony |
| Restricted proofs/workflows/guest lifetime | Purpose-specific TBD settings | Resend must not extend the original workflow deadline |

The weekly policy is a fresh-verification UX/security boundary, not an instruction to terminate work exactly at day seven. Model “verification due” separately from ordinary token expiry. On a next app opening/return, authenticated actions wait for the required proof; offline camera capture remains available within existing queue limits. Define mobile lifecycle detection and its server-bound enforcement contract in implementation; do not trust a client flag to override revocation, absolute staff limits or access-token expiry. No background keepalive exists merely to defeat the prompt.

## States and orthogonal gates
```mermaid
stateDiagram-v2
  [*] --> SignedOut
  SignedOut --> Verifying: sign in
  Verifying --> Active: qualifying proof
  Active --> Renewing: access expires
  Renewing --> Active: atomic rotation
  Active --> DueDuringUse: weekly due
  DueDuringUse --> FreshProofRequired: next opening or return
  FreshProofRequired --> Active: qualifying proof
  Active --> SignedOut: logout or revoked
  FreshProofRequired --> SignedOut: explicit logout
```

Connectivity, setup/allergy gate, local biometric lock and server session state are independent. Network loss is not revocation or account switch. Offline remembered state is not proof the server would authorize a new operation. Other setup gates are not bypassed by offline capture permission.

## Coordinated refresh
One client session coordinator owns the token bundle and one in-flight refresh across foreground/background callers. AppDB locks/revalidates the family, account state, recovery generation and current verifier; consumes the old refresh proof once and creates a successor. Store only verifiers. Atomically replace the mobile credential bundle before releasing queued eligible calls.

Recognized reuse of a consumed refresh credential revokes the affected family/session and dependent grants. Do not revoke an independently created newer session solely because an old family was replayed. A committed rotation whose response is lost is uncertain: reconcile under the approved narrow protocol or require fresh sign-in. Never recover raw secrets from a generic idempotency receipt or repeatedly replay the old credential. Exact recovery/receipt expiry policy remains implementation detail subject to no-secret persistence.

Automatic network replay of a business command is separate from refresh. Only replay with the original validated idempotency identity and an explicit command contract. 403 gate/permission failures do not refresh. 429 waits. 503 preserves credentials and reports dependency uncertainty. The scan four-total-attempt policy is not an authentication retry allowance.

## Weekly and device behavior
Successful password, verified passkey or eligible provider fresh proof resets only that device’s weekly reference. Google/Apple users use their provider rather than creating a mandatory Shufia password. Freshness support must be demonstrated; a newly issued provider token is not by itself proof of recent user authentication. Cancelled prompts preserve owner-bound unexpired local captures and do not sign a different user in silently.

When due offline, capture within two-photo/24-hour limits. Upload resumes only after permitted connectivity and eligible sign-in. Time passing while offline/awaiting verification does not suspend the capture TTL. Cached private-history display at each local lock/gate state needs the team’s mobile policy; capture permission alone is not unrestricted offline access to all history.

## Logout and session management
Device/session management is sensitive and requires fresh purpose-bound proof. Revoke-one is consumer-realm scoped; broader account-compromise/reset commands use their explicit policy. Online logout revokes the targeted family and detaches relevant streams/notification endpoints, then clears local credentials/private UI. Explicit queued-photo deletion needs warning and intentional choice. Offline logout clears local access but cannot confirm immediate server revocation; no claim that a remote credential was already invalidated. Never hand local captures to a new guest/account automatically.

## Streams and accepted work
SSE connection/replay authenticates its owner/realm. At access expiry, revocation, gate loss or authority outage, stop sending further protected output and reconnect only under eligible authority. Bytes already sent cannot be recalled; physical observation/write races must be measured. A stream reconnect does not reset weekly or staff inactivity timers.

Credential expiry, a temporary connection loss or a prompt does not by itself cancel accepted jobs or recharge assistant allowance. Workers recheck current execution authority and cancellation. A sensitive command accepted under a valid bound grant may execute after that grant expires, subject to current checks; the old grant cannot authorize new commands.

## Acceptance scenarios
Fresh device and existing weekly-old device; long active session spanning due time; next foreground entry while offline; access expiry during use; two simultaneous refresh callers; rotation response loss; consumed-token replay; independent second session; consumer/staff same email; cancelled provider prompt; invalid provider freshness; explicit logout with queued photos; staff idle while SSE remains connected. All are planned evidence, not passed tests.
