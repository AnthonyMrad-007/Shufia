# Shufia session lifecycle

Version v0.4 | 6 December 2026 | Design only

## Authority and scope
Accepted by NK: TypeScript for the Express/Node.js backend; opaque Shufia tokens; weekly password verification for local-password accounts; weekly Google/Apple sign-in for provider accounts without an extra Shufia password; multiple device sessions with independent weekly timers; offline captures when weekly sign-in is due, with uploads/authenticated server actions waiting.
Existing queue limits remain two pending photos, at most two products per photo and 24-hour expiry. Guest access and independent staff identities/2FA remain in force.
All mechanics and numerical values below other than those accepted rules are engineering proposals. This is not a working authentication system, full OpenAPI or final recovery/retention policy.

## Credentials and authority
Propose separate short-lived opaque access tokens and rotated opaque refresh credentials. Generate high-entropy unpredictable values with a reviewed cryptographic RNG; persist token verifiers rather than reusable plaintext secrets. Select crypto/library details in implementation design.
The application database owns identities, session/family state, challenges, verifier records, revocation and audit. Catalogue data is not consulted to authenticate a session.
Initially check authoritative session/account state on authenticated requests; Redis remains cache/rate-limiting infrastructure, not the sole session/revocation authority. Do not introduce an auth cache without an explicit revocation-consistency design.
Use TLS, protected platform credential storage and authorization headers. Tokens, passwords, provider proofs and reset codes must not reach analytics, URLs for ordinary API/SSE authentication, or logs. Recovery links use a dedicated secret-handling flow with URL redaction.

## Timer contract
| Timer | Proposed meaning | Status |
| --- | --- | --- |
| Weekly sign-in | weekly_due_at = last_full_auth_at + seven days, server clock, per device/session | Accepted interval and device scope |
| Access validity | 15 minutes, capped by weekly_due_at and any stronger session deadline | Proposed default, not approved |
| Refresh validity | Bound to that session/family and no later than weekly_due_at; successful full sign-in creates fresh credentials | Proposed |
| Sensitive-action freshness | Additional recent proof for linking/credential changes and sensitive staff actions | Ceremony/window open |
| Staff inactivity/absolute limits | Independent stricter policy alongside mandatory 2FA; weekly consumer policy is not a staff exemption | Values open |
| Guest expiry/recovery | Independent from registered weekly prompts; never silently promote to an account | Values open |

Silent renewal, app activity, foreground entry and another device's sign-in do not update last_full_auth_at. Persist UTC server deadlines and give the client display hints; changing the phone clock cannot extend server authority.
At seven days require verification of the existing password or another provider sign-in; no automatic password change is required. Refresh denial at this boundary yields a typed reauthentication outcome, not a claim that the password is wrong.
Do not claim a provider returned fresh password entry simply because its token is newly issued. Verify provider-supported reauthentication and proof freshness; exact Google/Apple ceremonies remain a feasibility/contract item.

## Authentication and access are separate
A valid session identifies a principal. Current account status, onboarding, allergy-conflict gates, ownership and staff capability/2FA checks still determine allowed actions.
Model connectivity separately from session state: offline does not mean revoked, and a locally remembered session is not proof of current server authorization.

| Situation | Proposed app/server behavior |
| --- | --- |
| No credential | Offer sign-in or explicit guest continuation; no previous account's private state |
| Email verification pending | Restrict to verification/help/legal/sign-out routes; verification token grants no normal API access |
| Valid session, incomplete onboarding | Permit the documented onboarding surface, then normal access after required explicit answers |
| Allergy conflict unresolved | Existing resolution gate remains; credential refresh cannot bypass it |
| Access expired, refresh eligible | Coordinate one silent renewal; waiting requests resume after successful replacement |
| Weekly sign-in due | Block authenticated server actions until full sign-in; retain owner-bound queued photos |
| Offline while due | Allow captures within existing queue/expiry limits; no automatic upload until online sign-in succeeds |
| Session revoked/account disabled | Deny server access; expose the appropriate safe sign-in/help state without fallback to guest |
| Temporary network/dependency failure | Show recoverable connectivity/unavailability; preserve credentials/queue without treating failure as authorization |

The due-sign-in capture allowance does not override an unresolved allergy-conflict gate or other independently applicable restriction. Offline captures do not compute new server-backed personal assessments. The 24-hour expiry does not pause while offline or waiting for sign-in. Exact clock-recovery behavior after restart and whether the two-photo limit is per installation or shared across devices still need the queue contract; no silent multiplication of a server quota is approved.
Cached-history access while sign-in is due remains open. Offline capture permission does not imply unrestricted display of all cached private data.

## Proposed flow
```mermaid
stateDiagram-v2
    direction TB
    [*] --> SignedOut
    SignedOut --> Challenge: Start sign-in
    Challenge --> Active: Verify required factors
    Active --> Renewing: Access expires
    Renewing --> Active: Rotate credentials
    Active --> ReauthDue: Seven days reached
    Renewing --> ReauthDue: Deadline or uncertain rotation
    ReauthDue --> Challenge: Sign in again
    Active --> SignedOut: Logout or revocation
    ReauthDue --> SignedOut: Logout
```

The diagram covers registered authentication only. Profile gates and offline connectivity are independent. Challenge failure stays within a rate-limited challenge; staff requires its second factor before Active. Server deadline/revocation checks apply even if the client has not drawn the corresponding screen.

## Login, registration and providers
Propose a restricted registration/verification flow followed by normal authentication; an email verification link alone must not create a fully privileged session. Prevent account enumeration and repeated verification mail abuse.
For password sign-in validate credentials and account state, then create the registered session and deadline. Weekly verification is bound to the expected account and session; it must not silently authenticate a different account.
Provider sign-in uses a reviewed native/system-browser ceremony and server verification of provider proof, issuer/audience, nonce/state/PKCE as applicable. Provider identity binds to issuer/subject, not email equality alone. Provider-token handling does not change Shufia's opaque token choice.
If the user chooses a different provider account, use the explicit account-switch flow and protect the old account's queue. Linking an additional provider requires proof for both identities and fresh authorized context.
Guests retain their distinct protected credentials. On optional import, prove both ownerships and commit selected data plus guest retirement atomically in the application database; registration alone does not silently import or merge data.

## Renewal and request coordination
The Flutter session service owns credential replacement across foreground/background callers. Queue authenticated work behind one in-flight renewal; do not let every HTTP 401 trigger another refresh.
Propose an application-database transaction that checks the session/account/deadline and current refresh verifier, consumes it once, creates one successor and commits. Store token family/generation relationships so reuse can invalidate the affected family.
After success, atomically replace the mobile credential bundle before releasing waiting callers. A crash or lost response after server commit leaves rotation uncertain. Conservative proposed fallback: require fresh sign-in instead of repeatedly replaying an old refresh credential or adding an unreviewed grace period. This is a deliberate UX cost pending a separately reviewed recovery protocol.
Recognized reuse revokes the affected device session/family and access credentials. Another device's independent session is not automatically revoked by this event unless a separate account-compromise rule applies.
Authentication replay and business-command replay are different. An API may retry a command only with its original idempotency identity and a contract that excludes duplicate effects. Never automatically replay an ambiguous purchase/import/chat submission just because renewal succeeded.
HTTP 403 for ownership/capability/gate failures does not trigger refresh. HTTP 429 uses retry guidance; network/authority failures are not invalid-password outcomes. Product initial-plus-three processing retries do not govern authentication attempts.

## Weekly prompt, devices and logout
A successful qualifying full sign-in rotates/replaces the current device's credentials and sets its next weekly deadline. Other devices' deadlines remain unchanged. Failed/cancelled prompts do not delete pending captures or switch accounts.
Propose a session-management screen listing minimally identified device sessions and allowing revoke-one or revoke-all within the consumer realm. A random installation reference is not a secret or proof of device possession.
Online logout revokes the target session/family and detaches notification/stream targets, then removes local credentials/private presentation state. Define a separate explicit choice for deleting locally queued captures; never transfer them automatically to guest or another account.
Offline sign-out can clear local credentials/UI but cannot prove immediate server revocation. Describe that limit honestly; final offline revocation retry/storage behavior needs a mobile contract. Explicit local logout must not leave reusable credentials accessible to ordinary app flows.

## Password recovery and staff
Propose generic reset-request responses with comparable timing and rate limits. A valid short-lived single-use reset proof permits password replacement only, not general browsing or automatic login.
On completed consumer password reset, propose revoking all consumer sessions/refresh families and outstanding reset proofs in the same application-database transaction; notify through an established channel and require normal sign-in. Merely requesting a reset must not revoke sessions or lock out the account.
Provider-only consumers recover at their provider. Do not create a local password from a matching email or through a recovery backdoor.
Staff has a separate authentication surface and challenge lifecycle. Primary proof alone grants no staff business capabilities. Recovery codes, second-factor replacement, invitations and bootstrap need a separate higher-assurance contract; consumer email/reset/sign-in cannot satisfy staff recovery.
Session changes are scoped by realm/principal even when a staff and consumer identity share an email address. Recovery/audit retention and notification templates remain policy-dependent.

## Streams, durable work and dependencies
Authenticate SSE connection/replay and recheck authority for protected output. Proposed enforcement: stop further private stream delivery at the access/session deadline, revoke/gate event, or loss of the authority dependency; do not send protected deltas while renewal is pending. Reconnect with renewed credentials and the prior cursor.
Transport closure or weekly reauthentication does not by itself resubmit/cancel a durable job, recharge assistant quota or erase a completed result. Account/policy changes still require the worker's current authorization/publication checks.
Bytes already transmitted cannot be recalled. Exact revocation observation, response-write races and worker eligibility must be bounded in the physical implementation; do not claim instantaneous global revocation.
If the application database cannot establish authority, reject affected new protected work as unavailable. Redis limiter outage follows its explicit admission policy; it cannot silently mean unlimited authentication attempts. Public/legal/help surfaces may remain available under their own contracts.

## Proposed API-to-mobile outcomes
These are Shufia draft codes, not provider/OAuth error codes or a completed endpoint specification.

| Outcome | Proposed HTTP handling | Mobile action |
| --- | --- | --- |
| AUTH_ACCESS_EXPIRED | 401 for a recognized expired access credential | One coordinated refresh if eligible; replay only under the command contract |
| AUTH_REAUTH_REQUIRED | 401 when weekly or required fresh proof is due | Open the appropriate account-bound sign-in flow; preserve unexpired queue |
| AUTH_SESSION_REVOKED | 401 for a recognized revoked session | Clear active authorization/UI; no automatic guest/account switch |
| AUTH_CREDENTIAL_INVALID | 401 with no account-existence disclosure | Stop refresh loops and show sign-in/recovery |
| ACCESS_GATE_REQUIRED | 403 with a safe gate identifier for an authenticated owner | Complete onboarding/conflict resolution; refreshing cannot bypass it |
| AUTHORITY_UNAVAILABLE | 503 when current authority cannot be established | Retry according to service guidance; do not erase credentials or grant access |
| RATE_LIMITED | 429 for a known enforced limit with retry guidance | Wait; do not count this as wrong credentials |

Order checks to reject invalid/revoked realm-scoped credentials, enforce weekly deadlines, distinguish an expired access credential from an eligible refresh proof, then evaluate current gates/ownership/capabilities. Restricted recovery/reauthentication routes have their own proof contracts; a refresh credential or expired access token never grants normal resource access.
Account-disabled, forbidden-resource and malformed-proof responses still need exact enumeration-safe mappings. A generic 401 alone is insufficient grounds for repeated token renewal.

## Candidate persisted records and events
Propose records for realm-scoped principal/credential references; installation session with last_full_auth_at, weekly_due_at, status and revision; access verifiers; refresh families/generations; restricted verification/recovery/2FA challenges; revocation/security epoch; and minimal audit events.
Keep these in the application database. Audit events include sign-in success/failure, full reauthentication, refresh reuse, logout/revocation, recovery completion and staff assurance change, without raw secrets or private profile contents.
Do not select personal-data retention or collect precise location through this design. Exact tables, uniqueness, locks, expiry indexes and migrations belong to physical database design.

## Proposed operation contracts and next decisions
| Operation | Authority/result boundary |
| --- | --- |
| Start/complete registration or password/provider sign-in | Restricted proof ceremony; mint only the proper realm/session after checks |
| Renew access | Refresh proof only; atomic rotation, current deadline/account checks |
| Reauthenticate | Bind expected account/session; full proof, replace credentials, reset this device's deadline |
| List/revoke sessions | Current consumer ownership and required fresh proof for sensitive commands |
| Request/complete password reset | Generic request; single-use restricted completion and atomic revocation |
| Logout | Idempotent realm-scoped revocation and local-state reconciliation |

Names above are use cases, not final endpoint paths or request schemas.
Remaining review items: proposed 15-minute access lifetime; refresh response-loss fallback; staff timeout/fresh-proof rules; verification/reset/challenge lifetimes and abuse limits; offline cached-history/logout details; cross-device queue-cap scope; and verified provider freshness capabilities. None is silently accepted because included here.
Next artifact: exact authentication endpoint schemas/error codes and physical identity/session tables, with the threat/verification cases attached.

## Verification and references
See [session/access](session-access-spec-v0.4.md), [data transactions](data-access-spec-v0.4.md), [HTTP/SSE](../planning/http-sse-design-v0.4.md) and planned ARC-01/02/11/15/17–20 in the [verification matrix](verification-matrix-v0.4.md).
These remain design cases, not executed authentication/security tests.

- OWASP Session Management: https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
- OAuth 2.0 Security BCP, RFC 9700 section 4.14: https://www.rfc-editor.org/rfc/rfc9700.html#section-4.14
- OWASP Forgot Password: https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html

The sources inform session renewal and recovery controls. Shufia's weekly policy, timer values and operation contracts are project decisions/proposals, not requirements imposed by those sources.
