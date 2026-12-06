# Application session model

Status: accepted by NK on 6 December 2026; implementation pending.
Version: v0.4.

## Decision
Use opaque Shufia tokens checked against authoritative server-side session state. Require weekly password prompts. Silent access renewal must not reset the weekly full-authentication timer.

Application identities and session records belong in the application database, separate from the shared catalogue. Consumer, guest and staff credentials remain distinct; staff access independently requires 2FA.

## Design consequences
Keep token values meaningless and free of private profile data. Server-side checks determine ownership, current access gates, revocation and staff assurance. Token format does not by itself implement these checks.
Persistent login and silent renewal are permitted between weekly prompts. The weekly interval is seven days; NK also accepted multiple devices with an independent weekly timer per device/session and continued offline captures when weekly sign-in is due. Uploads/authenticated server actions wait for sign-in; existing two-photo, two-products-per-photo and 24-hour queue limits remain. Exact access/refresh lifetimes, remaining expiry gating, recovery and in-flight stream handling require the session contract pass.
For local-password accounts the weekly prompt requests the Shufia password. NK selected signing in again through Google/Apple each week for provider accounts, without an additional Shufia password. Shufia must never collect a Google/Apple password. Provider support and proof freshness must be verified before promising forced provider reauthentication.
Guest credentials do not have a password; this decision does not silently require guest registration. Independent staff 2FA and any stricter staff policy still apply.

## Alternatives
Signed JWT access tokens were discussed but not selected for Shufia-issued sessions. Google/Apple protocol tokens can still use their provider-defined formats and are not interchangeable with Shufia credentials.

## Implementation boundary
No credential implementation, token lifetime other than the weekly prompt interval, database migration or deployment is added. Accepted token/prompt direction does not approve the remaining proposed engineering details.

## References
https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
https://www.rfc-editor.org/rfc/rfc9700.html
