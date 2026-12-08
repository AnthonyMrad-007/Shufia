# Identity email dispatch and proof lifecycle

Version v0.4 | Consolidated 8 December 2026 | Asia/Beirut | Design baseline; implementation pending

## Why a fifth queue
`identity-email.jobs` is separate from ordinary `notification.jobs`. A narrow identity-email role may issue a proof only for an already eligible verification/reset/invitation/recovery workflow. It cannot edit credentials, change roles, invite arbitrary targets or perform the workflow transition. Ordinary notifications never receive proof-issuance rights. Same existing server/broker is the intended footprint; mail transport/no-extra-budget deliverability remain unverified.

## Creation and dispatch
1. API validates the appropriate request/actor and commits a restricted workflow, delivery intent and outbox reference. Public reset requests stay generic and do not change account/session state. Sensitive queued requests bind accepted proof/purpose/target/security/recovery revision.
2. Relay publishes only identifiers and safe required metadata. No raw proof, replacement token, email body or private profile is stored in the envelope.
3. Worker claims the delivery attempt and revalidates workflow status, target, original deadline, security/recovery revision and current permission. Expired/cancelled/ineligible work is not sent.
4. Mint a new random proof in RAM, compute the purpose-bound keyed verifier and persist verifier/expiry/workflow-stage/attempt metadata before the mail adapter is invoked.
5. Compose the link/message in memory and send outside the transaction through the selected adapter. The email necessarily contains the proof; provider logs/retention and mailbox delivery are separate risks to review.
6. Record only the actual provider receipt/outcome, safe attempt reference and delivery status. A timeout is uncertain, not definitely unsent or delivered. Do not reconstruct a lost raw secret from the verifier or a saved body.

## Response loss and sibling proofs
If a proof was persisted and the send outcome is uncertain, an eligible bounded retry may mint a new sibling proof within the same original workflow deadline. Issuing a sibling does not invalidate an earlier still-valid sibling solely because another email was sent. Otherwise a delayed first message could frustrate the user without improving actual authority.

Explicit redemption locks/revalidates the workflow stage and matching proof, then atomically consumes the stage and all sibling proofs with the domain transition and security evidence as required. The first successful redemption wins; later siblings cannot complete it again. Bind recovery/security generation and expected account/staff realm. Resend must never extend the original workflow deadline or reset an exhausted attempt budget.

Purpose-specific workflow lifetime, dispatched-proof lifetime, resend cooldown, maximum siblings, send attempts and redemption limits are I08/O09 decisions. No arbitrary number is approved here. Multiple emails may arrive after uncertainty; exactly one eligible business transition may occur.

## Safe link interaction
GET/preview must not consume a proof or perform reset/verification/invitation completion. Mail security scanners can follow links. Explicit state-changing redemption submits the restricted proof and intended action under the appropriate contract. Use configured allowed origins/URLs, not an untrusted Host header or user-supplied redirect. Redact proof-bearing URL data from gateway/application diagnostics. Normal API/SSE tokens remain out of URLs.

## Restore and deletion
Journal-covered consumption/revocation cannot be undone by a database restore. Validate recovery generation before accepting a link from a restored database; missing security authority restricts redemption. A retired guest, cancelled invitation, changed staff permission or expired workflow cannot be revived by broker redelivery. Retention of proof metadata, provider receipts and messages remains policy-specific; no raw proof is justified by audit needs.

## Planned evidence
Crash before verifier commit; verifier committed before send; SMTP accepted then response lost; old and new emails arrive in reverse order; simultaneous sibling redemption; GET scanner preview; changed permission while queued; original deadline across resends; staff/consumer same email; restored consumed proof; no secret in outbox/log/receipt. See [verification](verification-matrix-v0.4.md), [access](session-access-spec-v0.4.md) and [journal](../security/security-journal-v0.4.md). No SMTP service or mailbox test has been enabled by this documentation.
