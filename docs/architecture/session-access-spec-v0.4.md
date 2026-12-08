# Identity, staff assurance and sensitive access

Version v0.4 | Consolidated 8 December 2026 | Asia/Beirut | Design baseline; implementation pending

## Authority model
AppDB is authoritative for identities, typed subjects, credential/security revisions, session families, grants and access gates. An opaque token identifies a credential reference; current account status, realm, session, recovery generation, setup gate, resource ownership and staff permission determine authority. Redis does not independently grant identity access.

Registered, guest, staff and restricted workflow credentials are purpose/realm separated. The same email may appear in staff and consumer accounts with no role inheritance or automatic linking. Provider issuer/subject binding is distinct from email equality. No client-supplied subject, role, recovery generation or owner ID is trusted.

## Secret representation
Generate session/workflow secrets from 32 CSPRNG bytes and encode base64url. Store purpose/realm-separated HMAC-SHA-256 verifiers as bytea with key version; store lookup metadata without reusable raw values. Keep key material outside the databases under the configured keyring. No raw token, password, recovery code, provider proof, email-link proof, chat prompt or private label appears in logs, outbox envelopes or idempotency receipts.

Passwords use Argon2id via argon2, unique salts and encoded algorithm parameters. The accepted starting floor is 19 MiB, two iterations, one lane; benchmark actual hardware before choosing stronger operational parameters. Verify expensive hashes outside a long database transaction, then lock/revalidate the credential revision before committing authentication/security effects. Rehash only under the current reviewed policy. Accept 15–128 Unicode code points after NFC, with no silent truncation, trim/case fold or arbitrary composition. Weekly proof is not a password-change rule. Local known-bad-password source/rights remain TBD.

Generic unauthenticated responses and bounded dummy-hash paths reduce enumeration without claiming perfectly identical timing. Rate-limit requests and expensive work. Do not auto-retry invalid passwords or let outsiders permanently lock accounts. Required limiter/authority unavailable means 503, not an unbounded attempt allowance.

## Consumer sensitive ceremony
Sensitive device/session/passkey/credential management requires fresh password, server-verified passkey, or eligible fresh Google/Apple proof. A normal valid access token is insufficient. A purpose-specific grant is bound to actor, realm, purpose, relevant target/security revision and recovery generation, and lasts no more than five minutes. Relock on leaving/backgrounding that feature; server expiry remains authoritative. A device-local biometric unlock does not establish a fresh server proof unless it drives an actually verified passkey ceremony.

Queued sensitive commands validate the grant at durable acceptance and retain only the authorization decision/binding, not the raw proof. Grant/token expiry while queued does not alone cancel accepted work. Execution rechecks current subject status, security revision, permission, target, cancellation and recovery generation. A new or changed sensitive command needs its own valid acceptance checks. This preserves both durable semantics and current revocation authority.

## Staff lifecycle
| Situation | Required behavior |
| --- | --- |
| Normal staff sign-in | Password plus separately enrolled staff passkey, not consumer/provider assurance |
| Session bounds | 15-minute inactivity and eight-hour absolute maximum; current server time |
| Return/background resume | Fresh staff passkey while the session remains otherwise valid |
| Passive traffic | SSE, polling, refresh and heartbeat do not reset staff activity |
| Sensitive administration | Fresh password and passkey according to the purpose; ordinary token alone is insufficient |
| Contributor | Submit versioned content changes within assigned permission |
| Reviewer | Independently approve exact revision; no self-approval |
| Administrator | Manage staff under invariant checks; does not automatically inherit content/scientific approval |
| Analytics | Separate aggregate permission assignment still needs team decision; no private-history browsing by default |
| Role/suspension/security change | Revoke affected sessions/grants and require current execution authorization |

Initial provisioning uses a restricted operator-console first-admin procedure, followed by invitations. Never expose public bootstrap, default credentials or an invented initial administrator. Under concurrency, changes cannot remove the last activated administrator. Serialize the relevant administrative invariant in the transaction rather than checking it in a prior unprotected read.

## Staff recovery, deliberately simple
An unused recovery code with password substitutes for the missing passkey step. Codes have 128 random bits, grouped Base32 representation, account/set/purpose-separated HMAC verifiers and atomic single-use consumption. Replacing a set invalidates all old codes. Count, attempt budgets and challenge expiry remain explicit unmeasured settings.

When codes are unavailable, one other Administrator may approve a restricted role-preserving recovery through an established channel after fresh password/passkey assurance. The requester completes the restricted ceremony and enrolls a replacement factor; no normal staff browsing until required assurance is restored. Do not require an unnecessary multiple-admin quorum that the user rejected. If no administrator is available, a restricted operator-console procedure may recover an existing enabled administrator only. No public recovery can create an admin, promote a contributor or reactivate a suspended account.

## Consumer reset and credential management
Reset requests return generic safe outcomes and do not revoke or lock an account. Successful proof redemption changes the password, consumes sibling reset proofs, increments relevant credential/security revisions, revokes consumer sessions and requires normal sign-in; it is not automatic login. Provider-only consumers recover with their provider. Matching email is never permission to create a local credential or link identities.

Link additional consumer routes only with proof of both sides. Remove credentials with fresh purpose-bound proof, protect the last usable route and revoke sessions whose authority depends on the removed route as specified. Detailed provider freshness/link/unlink screens and libraries are meeting/integration work.

## Gates and safe outcomes
| Condition | Outcome intent |
| --- | --- |
| Invalid/expired/revoked normal authority | 401 stable safe code; coordinated refresh only for an eligible recognized expiry |
| Valid identity but setup/allergy conflict unresolved | 403 with safe resolution state; no refresh loop |
| Foreign owner or wrong parent/child pairing | 404 where needed to conceal existence; never return private content |
| Valid identity but missing staff permission/fresh grant | 403; current purpose determines ceremony |
| Stale expected revision or incompatible idempotency reuse | 409 |
| Known exceeded limit | 429 with safe retry guidance |
| Required authority/limiter/journal durability unknown | 503 for the affected operation; not “wrong password” |

See [session timing](session-lifecycle-v0.4.md), [identity email](identity-email-v0.4.md), [journal](../security/security-journal-v0.4.md) and [planned checks](verification-matrix-v0.4.md). These controls are not implemented authentication tests. References: [OWASP password storage](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html), [NIST 800-63B-4](https://pages.nist.gov/800-63-4/sp800-63b.html), [OWASP forgot password](https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html). Project timer/length rules remain project decisions, not blanket standards-compliance claims.
