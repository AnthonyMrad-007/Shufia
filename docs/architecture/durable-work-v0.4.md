# Durable operations, retries, cancellation and accounting

Version v0.4 | Consolidated 8 December 2026 | Asia/Beirut | Design baseline; implementation pending

## Work ownership and receipt
The acceptance transaction validates current actor/realm/setup/permission/target, reserves an idempotency identity, records validated immutable input references and their fingerprint, creates operation/jobs, applies required capacity/usage reservation and writes the AppDB outbox. Commit before returning 202. A synchronous completed effect may use its corresponding completion response; never call a staged file “accepted processing” before the durable command exists.

Staged uploads have owner-bound descriptors, size/media/digest checks and explicit finalization. An upload response loss requires an authorized lookup of that same stage/command; it is not permission to create another scan automatically. The local slot is freed only after confirmed acceptance. Accepted server work survives local pending-photo TTL; server file/job retention is separately held.

## Logical model
| Record | Purpose |
| --- | --- |
| Operation | Actor/realm, command purpose, immutable input references/fingerprint, status/revision, cancellation and current result |
| Job | Workload, operation/parent item, state, retry budget, eligible-at and claim/fence |
| Attempt | Unique claimed execution, lease generation, observed external outcome and publication eligibility |
| Idempotency receipt | Owner/realm/method/target/key uniqueness and request fingerprint; stores outcome references, not raw tokens |
| Reservation / usage entry | Admission resource/assistant allowance accounting, reconciled separately from abuse limiting |
| Outbox / inbox | Originating transaction delivery intent and recipient deduplication/effect receipt |

Names identify design records; the physical table dictionary lists stable fields, and provider/scientific payloads remain research-dependent. No exact SQL schema is approved by this table alone.

## Idempotent acceptance
Atomically reserve a key bound to subject/realm, command/method, concrete target and validated payload fingerprint. Exact authorized replay returns the recorded logical outcome. Incompatible reuse returns 409. A check-then-insert outside the transaction is insufficient. Receipt retention is a policy choice, not an indefinite guarantee. Replays still require proper ownership/current access and cannot resurrect a retired guest or expose another account’s result.

## Relay and broker
Each database has a local outbox committed with its originating change. Relay claims bounded batches, publishes stable event/job references and records confirmation without treating it as completion. A crash before confirmation can lead to redelivery. Consumer inbox/effect uniqueness and authoritative job state must absorb repeats. Ordinary Redis pub/sub is not the durable record.

Queue families are scan.jobs, recommendation.jobs, assistant.jobs, notification.jobs and identity-email.jobs. Their roles share no blanket data privilege. RabbitMQ is a delivery mechanism; PostgreSQL governs cancellation, allowed attempts, usage and terminal effects. Exact broker queue type, durability/topology, dead-letter settings and limits require deployment review.

## Claim, execute and publish
Claim eligible work transactionally; assign a new server-authoritative lease/fencing generation. Carry the fence with the attempt. Decode/inference/provider calls happen outside the database transaction. Before result publication, lock operation then related jobs in stable order and revalidate lease, current attempt, cancellation, owner/realm, security/recovery generation, target revision and result membership.

A superseded/expired worker may record a safely scoped diagnostic outcome but cannot publish as the current success or settle a second logical charge. Expired lease/redelivery does not automatically mean the provider call never happened. Reconcile uncertain external attempts rather than promise exactly-once inference.

## Retry budget
Each product has one initial attempt plus at most three automatic transient retries across mobile/API/workers, not four per layer. Permanent invalid/unreadable/domain failures do not consume unlimited retries. Backoff/timeouts and numerical manual-retry caps remain TBD. Manual retry creates a new operation/key under current admission and authorization; it cannot overwrite the previous immutable result or reactivate a cancelled fence.

## Cancellation race
Cancellation and completion use the same lock order: operation first, jobs ordered stably. The first committed compatible terminal transition wins. Once a cancellation decision is effective, no new successful result is published for the cancelled unfinished work. Already completed sibling results remain. A request to cancel does not erase history or prove an external model call stopped. If provider work cannot be interrupted, mark its local publication/accounting state honestly and reconcile the attempt.

Per-product independence matters: one photo parent may have success plus pending, failure or cancellation. Parent aggregate state is derived from those item states. Do not block a usable success while asking for a failed item correction; do not silently merge different region inputs.

## Assistant concurrency and money/resource truth
Accept only one active generation per conversation using an authoritative constraint/transaction, order messages on the server and bind the exact context/retrieval references. Reserve allowance before dispatch according to the future chosen unit/window. A retry/reconnect of the same logical request must not create a second reservation or charge. Saved output retains complete/incomplete/cancelled semantics.

Redis rolling abuse limits and AppDB durable allowance accounting answer different questions. An external timeout may still have consumed service/local resources; blindly refunding or retrying all unknown calls is not justified. Selected settlement/refund rules, tokenizer/accounting and reconciliation evidence remain M07/AM-dependent choices. Persist uncertainty without inventing a provider receipt.

## Shared catalogue publication
An app-authorized command includes exact draft revision/reviewer and durable audit intent. CatalogueDB atomically writes content/publication state, command receipt and outbox. AppDB records/reconciles outcome separately using the same command identity. No ordinary transaction spans both databases. Current permission withdrawal/cancellation and in-flight catalogue commits need the documented authorization linearization and reconciliation tests; do not claim absence of every cross-database race from a two-box diagram.

## Fresh proof versus queued execution
Sensitive proof is checked when accepting the bound command. Store actor/realm/purpose/target/fingerprint/security revision/recovery generation, never raw proof. Grant expiry does not alone void that accepted command. Execution rechecks current authority and cancellation; changed inputs or a new action require a new acceptance decision.

See [pseudocode](../design/pseudocode-v0.4.md), [data transactions](data-access-spec-v0.4.md), [recovery](../operations/recovery-v0.4.md) and [verification](verification-matrix-v0.4.md). These are design obligations; no concurrent worker, broker or provider test has run in this consolidation.
