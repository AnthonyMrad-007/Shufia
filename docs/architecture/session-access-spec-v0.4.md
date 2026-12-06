# Shufia identity session and access specification

Version v0.4 | Architecture refinement dated 6 December 2026
Status: proposed engineering specification. ADR 0002 chooses the Shufia session representation; lifetimes, recovery and staff bootstrap remain R04/R07. No credential implementation is added.

Application identities/session records belong in the accepted application database, not the catalogue database. Token representation remains ADR 0002's open choice.

## Identity separation
Model guest, registered consumer and staff as separate security contexts. The same email can exist in consumer/staff contexts without sharing sessions or privileges. A guest credential authorizes that guest's permitted records; a guest identifier alone authorizes nothing.
Google/Apple proof is verified in the authentication flow to establish/link a consumer identity. It is not blindly accepted as a Shufia staff session. Use maintained protocol libraries and validate provider-specific claims/proof; exact SDKs/redirect/PKCE details require the authentication contract pass.
Consumer linking requires proof of ownership; matching email strings do not automatically join accounts. Guest migration verifies both guest and consumer ownership and creates fresh authorized context after its committed transition.

## Server principal context
Proposed internal fields: principal_ref, realm, session_ref, assurance, capability references, policy revision and account/gate status. Derive these server-side. Do not accept them from normal request payloads.
Application data models receive the authorized context and typed resource references. No controller can turn an arbitrary resource ID into an unrestricted private lookup.

## Session alternatives under review
Recommended starting direction: opaque app tokens whose verifiers/session state are checked server-side. Keep tokens meaningless and free of email, allergies or role claims. The token value is a credential; logs and query strings must not carry it.
Alternative: signed short-lived JWT access tokens with refresh/session/revocation state. Signatures alone do not establish up-to-date permissions, account deletion or staff assurance. Strong current-state checks still apply to critical operations and streams.
Do not treat Google/Apple provider tokens, Shufia session credentials, guest credentials and staff 2FA challenges as interchangeable. No JWT signing scheme or fixed token lifespan is chosen here.

## Proposed assurance and command boundaries
| Context | Permitted class | Required checks |
| --- | --- | --- |
| Guest | Approved browse/scan/profile/history/purchase/recommendation functions | Protected guest session, ownership, gate state and configured abuse policy |
| Consumer | Approved consumer functions plus rating/review submission and assistant | Verified registered session, ownership, feature/policy/admission checks |
| Staff primary-factor challenge | Complete staff authentication only | No staff business capabilities before required second factor |
| Staff with required 2FA | Specifically granted catalogue/evidence/analytics/access-admin commands | Current independent staff session, capability, target revision and publication rules |
| Sensitive identity/administrative command | Linking, credential changes, access grants and similar high-impact actions | Proposed recent step-up and explicit target validation; exact ceremony remains open |

Staff publication requires a different authorized reviewer from the editor. Record editor/reviewer references and reject self-approval/stale reviewed revisions. This does not grant analytics users raw customer history or make an analytics role a staff-administrator role.

## Renewal, revocation and client handling
Proposed: authoritative session revocation, rotation at authentication/assurance transitions, separate per-device session records and logout revocation. Persistent login does not mean accepting a revoked credential.
If refresh credentials are selected, define atomic rotation/replay detection, client single-flight renewal and response-loss behavior before implementation. Do not solve retry ambiguity by logging or storing raw reusable tokens in plaintext. Exact rotation/idempotency/recovery and expiry values stay open.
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
This informs meaningless session identifiers and renewal at privilege transitions; the application-specific architecture remains a proposal pending ADR 0002 and the remaining policy values.
