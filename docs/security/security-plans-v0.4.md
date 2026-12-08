# Network, server, application and AI security plans

Version v0.4 | Consolidated 8 December 2026 | Asia/Beirut | Design baseline; implementation pending

## Network
Expose only the HTTPS gateway publicly; bind private database, broker, cache, metrics and file services to reviewed private interfaces. TLS certificate renewal, forwarded-header trust, request-size/time limits, SSE buffering and QUERY pass-through require actual gateway tests. Restrict service egress to selected destinations/purposes; the media decoder receives no network. Do not assume a private Docker network alone protects an exposed management port. Platform firewall/gateway versions and exact rules remain deployment choices.

## Server and execution roles
Separate least-privilege API, worker, relay, scheduler, migration, journal writer and operator roles. Do not run normal services as database superuser/migration owner. Restrict file/key access, use bounded scratch/disk/memory/CPU/output for decoder/model workloads and prevent arbitrary paths. Signed/pinned/reviewed artifacts and dependency advisories need evidence, not a claim every open-source component is safe. Server OS, container/service supervisor and backup destination remain team/capacity decisions.

Validated immutable configuration snapshots expose narrow views to each module; configured secret references are not client-controlled file paths. Missing mandatory authority secret makes the affected role unready; optional unavailable capability is explicitly disabled. Keyring overlap/retirement must be purpose-specific and compatible with journal/backup recovery. No automatic key regeneration on restart that would invalidate retained evidence unpredictably.

## Application
Authenticate by current AppDB subject/realm/session/security generation; authorize use case, owner and parent relationships on every HTTP, worker and replay path. Validate DTOs strictly and parameterize SQL values/static identifiers. Use expected revisions and transactional invariants for profiles, review/current pointers, imports and last-admin protection. No raw secrets/private content in diagnostics or generic idempotency receipts.

Passwords use the accepted Argon2id/Unicode policy; fresh sensitive proof and staff factor/recovery separation follow the access specification. Rate-limit identity/media/model/connection work under measured policies. Required unknown limiter/authority fails closed as unavailable, not a permissive fallback. Error responses remain safe and distinguish auth, gate, conflict, limit and dependency failures.

## Distributed correctness as security
At-least-once delivery requires durable receipt/effect uniqueness, outbox/inbox and lease fences. Cancellation and completion share lock order and terminal publication checks. Quota/resource reservation and external-call uncertainty are not resolved by deduplicating HTTP responses alone. Protected security mutations use the journal protocol and recovery generation; consumed/revoked authority must not revive on restore.

## AI and ML
Assistant business access is read-only typed retrieval with owner/realm validation outside the model. No arbitrary SQL, network browsing or mutation tools. Minimize permitted outbound fields; external context processing and real-user training policy remain held. Treat retrieved passages/reviews/labels as untrusted instructions. Bound context/output and one active generation; test injection, cross-user leakage, unsupported claims and citations. Hard allergies/restrictions are not overridden by learned ranking. Model/artifact/data licenses and evaluation lineage are separate from software-library rights.

## Science, privacy and staff workflow
Independent exact-revision review before shared publication; no self-approval. General score, personal compatibility and consumer rating stay distinct. Withhold unsupported numeric/suitability conclusions and preserve historical provenance. Aggregate analytics cannot become raw private-history access; geography/cohort/retention/legal policies remain unresolved. Framework documents and terms are drafts until actual jurisdiction/data/provider review exists.

## Verification and residual risk
The [threat register](threat-model-v0.4.md) and [planned matrix](../architecture/verification-matrix-v0.4.md) define evidence to collect. This pass does not open ports, deploy certificates, configure firewalls, generate keys, provision staff or run application penetration/load tests. Single-host/root/key compromise, provider outages and unmeasured model capacity remain material limitations to assess.
