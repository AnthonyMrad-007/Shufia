# Shufia identity session and access specification

Version v0.4 | Architecture refinement dated 6 December 2026
Status: NK accepted opaque tokens and weekly password prompts in ADR 0002 on 6 December 2026. Remaining lifecycle/reauthentication mechanics are proposed; other lifetimes, recovery and staff bootstrap remain R04/R07. No credential implementation is added.

Application identities/session records belong in the accepted application database, not the catalogue database. Opaque token representation is accepted in ADR 0002.

## Identity separation
Model guest, registered consumer and staff as separate security contexts. The same email can exist in consumer/staff contexts without sharing sessions or privileges. A guest credential authorizes that guest's permitted records; a guest identifier alone authorizes nothing.
Google/Apple proof is verified in the authentication flow to establish/link a consumer identity. It is not blindly accepted as a Shufia staff session. Use maintained protocol libraries and validate provider-specific claims/proof; exact SDKs/redirect/PKCE details require the authentication contract pass.
Consumer linking requires proof of ownership; matching email strings do not automatically join accounts. Guest migration verifies both guest and consumer ownership and creates fresh authorized context after its committed transition.

## Server principal context
Proposed internal fields: principal_ref, realm, session_ref, assurance, capability references, policy revision and account/gate status. Derive these server-side. Do not accept them from normal request payloads.
Application data models receive the authorized context and typed resource references. No controller can turn an arbitrary resource ID into an unrestricted private lookup.

## Accepted session representation
Use opaque app tokens whose verifiers/session state are checked server-side. Keep tokens meaningless and free of email, allergies or role claims. The token value is a credential; logs and query strings must not carry it.
JWT access tokens were considered but not selected for Shufia-issued sessions. Strong current-state checks apply to critical operations and streams; the chosen opaque format does not remove authorization requirements.
Do not treat Google/Apple provider tokens, Shufia session credentials, guest credentials and staff 2FA challenges as interchangeable. No Shufia JWT signing scheme is needed for this choice. Access/refresh token lifetimes remain open; the weekly prompt interval is separate.

## Proposed assurance and command boundaries
| Context | Permitted class | Required checks |
| --- | --- | --- |
| Guest | Approved browse/scan/profile/history/purchase/recommendation functions | Protected guest session, ownership, gate state and configured abuse policy |
| Consumer | Approved consumer functions plus rating/review submission and assistant | Verified registered session, ownership, feature/policy/admission checks |
| Staff primary-factor challenge | Complete staff authentication only | No staff business capabilities before required second factor |
| Staff with required 2FA | Specifically granted catalogue/evidence/analytics/access-admin commands | Current independent staff session, capability, target revision and publication rules |
| Sensitive identity/administrative command | Linking, credential changes, access grants and similar high-impact actions | Proposed recent step-up and explicit target validation; exact ceremony remains open |

Staff publication requires a different authorized reviewer from the editor. Record editor/reviewer references and reject self-approval/stale reviewed revisions. This does not grant analytics users raw customer history or make an analytics role a staff-administrator role.

## Weekly password prompt
NK requires a weekly password prompt. Track the last qualifying full authentication server-side and do not reset it on silent token renewal. The interval is seven days, independently tracked per device/session as accepted by NK. Another device's authentication must not extend it. Exact enforcement mechanics are specified as proposals in the [session lifecycle](session-lifecycle-v0.4.md).
Local-password accounts use their Shufia password. NK selected weekly sign-in through Google/Apple for provider accounts, without requiring a separate Shufia password. Never request a provider password inside Shufia; exact provider reauthentication/freshness capabilities must still be verified.
Guests have no password and must not be forced to register by implication. Staff sessions remain independently subject to 2FA and any stricter approved policy.
NK allows offline captures when weekly sign-in is due, under the existing two-photo, two-products-per-photo and 24-hour limits; uploads and authenticated server actions wait for sign-in. Proposed prompt timing: foreground entry or an attempted authenticated action. Remaining offline browsing, gate exceptions and in-flight stream mechanics are proposed in the lifecycle design. Network errors alone must not be treated as failed credentials or erase the local queue.

## Renewal, revocation and client handling
Proposed: authoritative session revocation, rotation at authentication/assurance transitions, separate per-device session records and logout revocation. Persistent login does not mean accepting a revoked credential.
The lifecycle proposes rotated refresh credentials, atomic rotation/replay detection and client single-flight renewal; its conservative response-loss behavior still requires review before implementation. Do not solve retry ambiguity by logging or storing raw reusable tokens in plaintext. Exact rotation/idempotency/recovery and expiry values stay open.
Mobile credential storage must use reviewed platform-backed secure storage. Separate app packages keep separate credential stores and do not exchange tokens through ordinary shared files.
On logout/account switch: clear prior-user private presentation state, detach streams and notification targets, and select only the new principal's data. Persistent comparisons and queues cannot cross principals accidentally.

## Conflict gate and long-lived access
An unresolved allergy conflict gates normal app use until explicit resolution. Keep only a documented minimum set of resolution/help/legal/sign-out routes available. Unanswered can resolve the prompt while retaining unknown declaration status.
SSE reconnection and replay must reauthorize the current session and operation; a cursor grants no access. Active streams must honor expiry/revocation/gate transitions according to the final policy. Socket lifetime is not session lifetime.
During import or credential/session transitions, re-evaluate job publication and private retrieval. Do not rely on stale role bits captured at job submission.

## Security verification needed later
Cross-realm/session substitution; guessed guest ID; owner/child reference mismatch; provider-token substitution; staff access before 2FA; self-publication; replayed linking/import; concurrent renewal; stale privilege after revocation; private state after account switch; stream access after revocation.
These are planned checks. No deployed auth, 2FA, secure storage or penetration testing is claimed.

## References
OWASP session management: https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html
This informs meaningless session identifiers and renewal at privilege transitions; the opaque representation and weekly prompts are accepted in ADR 0002; the remaining lifecycle details and policy values are still proposals.
