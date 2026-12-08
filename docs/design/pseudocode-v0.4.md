# Critical algorithms and transaction reasoning

Version v0.4 | Consolidated 8 December 2026 | Asia/Beirut | Design baseline; implementation pending

These are language-neutral specification algorithms, not production implementation or executed tests. Validate exact SQL/locking/protocol details before code. Source choices resolve through the decision register and corresponding architecture specification.

## Accept an idempotent long command
```text
validated = strict_validate(request)
authority = establish_current_subject_realm_and_gate()
input_refs = validate_owned_inputs_and_parent_membership(validated)
binding = fingerprint(validated, input_refs, purpose, target)
if sensitive: verify_fresh_purpose_grant_at_acceptance(binding)
transaction AppDB:
    lock/revalidate subject, security revision, recovery generation and target
    receipt = reserve_unique(subject, realm, method, target, key, binding)
    if receipt exists with different binding: conflict
    if identical committed receipt: return authorized saved outcome reference
    reserve required allowance/capacity
    create operation, item jobs and immutable input references
    save accepted proof binding without raw proof
    create local outbox references
commit
return durable accepted receipt
```
No model/provider/mail call occurs in this transaction. File staging alone is not this acceptance. Response loss reconciles the same receipt, never automatically creates a second logical command.

## Refresh once and handle family reuse
```text
client: share one in-flight refresh among eligible callers
server: verify opaque purpose/realm-bound refresh verifier
transaction AppDB:
    lock family/session and revalidate account, generation and inactivity policy
    if recognized consumed token:
        revoke affected family/session and dependent grants
        commit scoped revocation through covered security protocol as required
        deny; do not revoke a new unrelated session accidentally
    else:
        consume current refresh generation
        mint successor raw secret in RAM; store verifier only
        create eligible access verifier and successor metadata
commit
client: atomically replace credential bundle, then resume eligible callers
```
Actual revocation requiring the protected journal uses its prepare/ack/guarded-commit protocol rather than an imaginary atomic DB-plus-file transaction inside this abbreviated flow. Lost raw replacement response requires conservative reconciliation/fresh proof, not a secret-containing replay receipt. Weekly timer is not reset by refresh.

## Atomic guest import
```text
prepare plan from proved guest and consumer plus selected source/target revisions
preview and explicitly resolve conflicts; do not hold a database transaction for UI
prepare protected retirement intent and obtain required journal acknowledgement
transaction AppDB:
    lock participants in documented stable order
    revalidate both proofs, current revisions, active conflict resolutions and generation
    if prior identical committed receipt: return recorded result without guest revival
    if changed plan/data: conflict and replan
    apply selected private history/preferences using no-weakening rules
    commit chosen collision resolutions
    retire guest credential/subject state and detach its endpoints
    save import receipt, audit and completion outbox atomically
commit; reconcile protected journal completion
```
Import does not publish private corrections into CatalogueDB. Unanswered cannot silently clear an allergy. A dismissed conflict prompt does not resolve its gate.

## Worker claim, finish and cancellation
```text
claim eligible job with a new lease/fence and attempt; commit
execute bounded decoder/model/provider work outside transaction
transaction AppDB:
    lock operation, then jobs in deterministic order
    verify current attempt/fence/lease, actor/security/generation and input membership
    if cancellation already effective or authority lost: do not publish new success
    else publish result, terminal item state, accounting outcome and outbox
    derive parent partial/terminal state without erasing completed siblings
commit

cancel transaction uses the same lock order:
    if compatible terminal result already committed: preserve it
    else record effective cancellation for unfinished work and outbox
```
A provider may keep running after cancellation; no claim it stopped or cost nothing. Stale attempts cannot settle another charge. Retries respect the coordinated per-product initial-plus-three budget.

## Purchase response and correction
```text
transaction AppDB:
    validate owner, scan item, expected revision and response idempotency
    if bought:
        create or reference this response's dated purchase event once
    if correcting linked bought -> not bought:
        logically void only that response's linked event
    persist response revision and reminder suppression atomically
    retain other independent physical purchase events
commit
```
Trying/rating a sample never creates a purchase automatically. Notification dismissal never answers the purchase question.

## Identity email dispatch and redemption
```text
claim an eligible identity-email delivery reference
transaction AppDB:
    revalidate original workflow deadline, target, security/generation and sibling cap
    mint raw proof in RAM; store purpose-bound verifier and attempt/expiry metadata
commit
send composed email through adapter outside transaction
record actual receipt or uncertain outcome; no saved raw proof/body

explicit redemption transaction:
    validate and lock workflow stage + matching proof
    revalidate current eligibility/deadline/security/generation
    consume stage and all sibling proofs with required domain transition
    save audit/effect/completion intent under protected journal rules where applicable
```
GET preview never consumes. Lost delivery response may justify a bounded sibling retry, not extending the workflow or invalidating earlier valid siblings solely due to resend.

## SSE bootstrap and replay
```text
authenticate current owner/realm/recovery generation
establish durable event checkpoint and bounded overlap buffer
obtain coherent authorized snapshot under the agreed checkpoint protocol
emit snapshot/checkpoint, then subsequent journal events in sequence
deduplicate overlapping resource revisions
on reconnect validate bound cursor and current authority
if cursor expired/foreign/generation mismatch: safe bootstrap recovery
if backlog/authority bound exceeded: stop protected delivery and require recovery
```
The final SQL/snapshot/subscription protocol must prove no gap under racing commits. A simple snapshot followed by a later unbuffered subscription is insufficient. Reconnection observes saved jobs/generations and creates no new inference.

## Restore security before work
```text
enter restricted mode; stop admission/claims/relay as required
restore chosen DB/file/key/config state
validate trusted security journal/checkpoint and reconcile uncertain intents
apply consumption/revocation/retirement facts
advance recovery generation before protected authentication resumes
reconcile leases/fences, external-call uncertainty, outbox/inbox and usage
check accepted files and catalogue publication outcomes
rebuild disposable cache and establish limiter readiness
resume reviewed roles; record measured recovery evidence and limitations
```
Missing authority is a restricted-recovery condition. Never assume replaying every old pending message is safe after restore.
