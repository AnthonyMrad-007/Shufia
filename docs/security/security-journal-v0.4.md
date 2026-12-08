# Server security journal and rollback resistance

Version v0.4 | Consolidated 8 December 2026 | Asia/Beirut | Design baseline; implementation pending

## Purpose, scope and limits
The protected journal is saved on the server outside PostgreSQL rollback/restore. It records covered identity/security-invalidating facts needed to avoid reviving obsolete authority after restore: session/credential revocation, proof/code consumption, factor changes, guest retirement and relevant administrative security revisions. It is separate from ordinary diagnostics and from the user event/SSE journal.

Use a single authorized writer to append segmented records. Canonicalize the agreed minimal JSON with RFC 8785, chain HMAC-SHA-256 over the prescribed previous digest and canonical record bytes, and carry stream/sequence/key identifiers. The exact binary/framing format and key-rotation overlap must be frozen and verified before implementation. Canonical JSON alone is not authentication, and HMAC alone is not durable storage.

Minimal content identifies safe subject/realm/security revision/operation/effect references, intent/completion/abort/checkpoint kind and recovery generation as required. Never include raw tokens/passwords/recovery codes, email bodies, names/emails, label text, chat content or precise location. Journal retention and privacy treatment remain policy decisions; “security audit” is not permission to retain all personal data indefinitely.

## Mutation protocol
1. Commit a prepared AppDB security intent with stable operation ID, actor/target/security revision and effect binding. Preparing intent does not perform the covered change.
2. Ask the single protected writer to append and durably acknowledge the intent under the configured flush/file/metadata guarantee.
3. In a new guarded AppDB transaction, revalidate current actor/security/target/generation and intent binding; perform the covered mutation with audit and completion-outbox state atomically.
4. Append completion through the protected writer and reconcile delivery if its acknowledgement is lost. Record abort only when the protocol establishes the change did not commit; an uncertain intent remains uncertain until checked.

Do not hold an ordinary database transaction open while waiting for an external journal flush. A logged intent is not proof the database mutation committed. The journal and AppDB are not one distributed atomic commit. Repeated delivery of the same intent/completion is reconciled by stable identity/content, never appended as a contradictory new effect without review.

If intent durability cannot be established, do not commit a new covered security mutation. If DB commit occurred but completion delivery is uncertain, preserve the durable completion/outbox evidence and reconcile; do not roll back reality based only on a missing acknowledgement. Ordinary diagnostics failure does not automatically pause unrelated business operations, but a required journal failure pauses the covered changes.

## File-system acknowledgement
Specify append/framing, flush/fsync, file creation/rename and parent metadata handling, permissions and crash recovery. A successful API write or OS flush call is not universal proof against faulty hardware/controller/filesystem behavior; verify the actual environment. Single writer and segment sequence prevent conflicting append streams. Protect keys, segment files and checkpoints with separate scoped access as feasible.

## Tail completeness and trust
A valid HMAC chain detects changed/reordered records under the key assumptions, but cannot by itself prove the latest tail has not been truncated or an older valid segment set restored. Preserve a trusted high-water checkpoint independently of the restored database and compare it during recovery. Independent backup/checkpoint destination is a budget/deployment hold; same-host copies do not guarantee host-loss survival. If the host and keys are compromised, this protocol does not claim immunity.

## Restore protocol
Before protected identity access, establish the trusted stream/checkpoint authority; validate segments/sequence/key versions; reconcile prepared intents against actual DB commit/outbox and journal completion evidence; replay covered invalidations/consumption/retirement; advance recovery generation and invalidate old credentials/challenges/grants. Missing authoritative tail or inconsistent security state requires restricted recovery, not permissive login.

A consumed recovery code or email sibling stage must not revive from old data. A retired guest remains retired even if an old import receipt is replayed. New independent credentials created after an old compromise event must not be confused with the earlier family; scope revocation facts and generation rules explicitly.

## Verification still needed
Crash at each step; duplicate/out-of-order completion; truncated valid tail; unknown key version; old checkpoint; segment corruption; disk full/permission failure; consumed proof in restored snapshot; journal available but DB commit uncertain; DB available but journal unavailable; root/key compromise residual. See T03/T10 in [threat model](threat-model-v0.4.md) and [planned matrix](../architecture/verification-matrix-v0.4.md).

References: [RFC 8785](https://www.rfc-editor.org/rfc/rfc8785.html), [Node file-system API](https://nodejs.org/api/fs.html), [OWASP logging](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html). None establishes the untested deployment’s actual durability.
