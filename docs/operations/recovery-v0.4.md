# Degraded operation, backup and restore design

Version v0.4 | Consolidated 8 December 2026 | Asia/Beirut | Design baseline; implementation pending

## Dependency-specific behavior
| Failure | Required behavior / permitted fallback |
| --- | --- |
| AppDB authority unavailable | Stop affected protected admission/output/security changes; report unavailable, preserve local pending captures |
| CatalogueDB unavailable | Do not verify current facts/eligibility; explicitly labeled retained historical facts may be shown under rights/privacy policy |
| Catalogue cache unavailable | Bounded authoritative DB fallback, not unlimited query amplification |
| Required Redis limiter unavailable/unknown | 503 for protected admission, never unrestricted attempts |
| RabbitMQ unavailable | Durable committed outbox may wait within measured capacity; do not claim work delivered or accept without bound |
| Private-file storage unavailable | Pause/fail only affected stage/work; do not acknowledge durable file acceptance without the required storage state |
| Worker/model unavailable | Accepted job remains durable/status truthful; do not turn waiting into success or not found |
| External provider failure | Preserve unavailable/uncertain distinction; bounded eligible retries and accounting reconciliation |
| SSE disconnect/replay expiry | Authenticated replay or snapshot bootstrap; no generation resubmission or lost-owner data |
| Notification/email delivery failure | Saved results remain retrievable; security-email proof retry follows sibling workflow rules |
| Security journal durability unavailable | Pause covered security mutations and restrict uncertain recovery authority |
| Ordinary logs/metrics exporter fails | Contain/diagnose without silently losing authoritative business/audit state or granting access |

## Backup scope and honest objectives
Plan coherent AppDB/CatalogueDB recovery points, accepted-file references, keys/config needed to verify retained authority and the independent journal/checkpoints. Same-host backups may help operator/database mistakes but do not prove recovery from complete host loss. An independently controlled no-extra-cost destination, actual capacity, RPO/RTO, schedule, encryption/key custody and retention remain O04/P05 choices. Do not promise zero loss or invent a backup provider.

Where a PostgreSQL cluster recovery/PITR approach is chosen, verify what consistency it actually provides across both databases and file snapshots. External provider state and filesystem writes are not automatically transactional with PostgreSQL. Retain manifests/checkpoints sufficient to identify missing accepted objects and uncertain intents rather than presenting inconsistent state as complete.

## Restore ordering
1. Stop protected admission, journal-covered mutations, relays and job claims. Establish the intended restore scope, recovery point and trusted security checkpoint.
2. Restore selected database/file/config/key material under a documented restricted operator procedure; verify object availability and schema/migration histories.
3. Validate the protected journal chain/key versions and trusted high-water authority. Reconcile intent/completion against actual commit/outbox evidence. Apply covered revocations, proof consumption, credential changes and guest retirement.
4. Advance recovery generation and invalidate old credential/challenge/grant authority before normal identity access. Missing tail/checkpoint or inconsistent authority requires restricted recovery, not guessing.
5. Reconcile operations, attempts and fences. Expire/reissue claims only under the authoritative generation; uncertain external calls remain uncertain, not blindly repeated.
6. Reconcile outbox/inbox/effect receipts, usage reservations/settlements, catalogue publication outcomes and accepted file references. A stale DB snapshot is not permission to double-charge, republish or transfer a guest again.
7. Rebuild disposable caches and establish limiter admission readiness under its explicit policy; replay/bootstrap user event streams against the new recovery generation.
8. Resume execution roles in reviewed order, verify ownership/current publication and record measured restoration evidence/limitations.

## Recovery evidence
Test stale DB with newer journal, missing/truncated journal tail, already-consumed recovery code/email sibling, retired guest import, old refresh family replay, missing accepted file, job that called a provider before crash, duplicate broker delivery, catalogue commit with lost AppDB outcome and allowance reservation with uncertain cost. Measure RPO/RTO only after actual drills. Existing documentation and synthetic schemas are not a successful restore.
