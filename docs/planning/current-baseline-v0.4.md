# Current consolidated baseline

Version v0.4 | Consolidated 8 December 2026 | Asia/Beirut | Design baseline; implementation pending

Read the [decision register](decision-register-2026-12-08.md), [source reconciliation](source-reconciliation-2026-12-08.md), [BRD](../requirements/brd-v0.4.md) and [PRD](../requirements/prd-v0.4.md). These supersede earlier proposed mechanics where explicitly replaced. Historic source snapshots and AM responses remain intact.

## Product
Shufia is a mobile product-information application for packaged food and nonmedical/nonprescription hygiene/cosmetics. Android consumer demonstration and English UI are core. Arabic interface is optional. Barcode lookup and direct-label capture share one scan feature; known barcode lookup does not consume the two-photo queue. Labels may expose ingredients, relevant nutrition, provenance and uncertainty. A general numeric score, personal compatibility, preference prediction and user experience rating are distinct. Formula, scientific evidence depth and score eligibility thresholds remain held for AM/team research.

Two products per photo; two pending photos per device; 24-hour local unaccepted-photo TTL. Wi-Fi automatic upload by default, cellular off unless selected. One accepted photo has one parent operation and up to two independent items. Acceptance, not completion, transfers durable responsibility. Initial plus three transient retries per product. Immediate successful partial results remain usable. Private corrected/provisional inputs never silently replace shared reviewed facts.

Explicit answered/none/unanswered onboarding; proof-bound pseudonymous guest synchronization and optional atomic import into new/existing consumer account. Allergy conflicts block normal access until explicit declare/remove/unanswered resolution. Dated repeated purchases have no store/price fields. Purchase, use and review are separate, so gifts/samples can be rated. Registered optional category ratings, one current review plus revisions; public visibility/moderation still require decisions.

Two same-functional-group comparison slots; pinned historical results and explicit reassessment. Search by name/brand/category. Registered read-only Ask Shufia includes contextual product/comparison actions and automatically uses authorized relevant profile/scans/purchases/ratings; extra attachment/context boundaries remain explicit. Actual trained ML and grounded/cited assistant evaluation are proposal commitments.

## Accepted architecture
TypeScript Express/Node; PostgreSQL AppDB for identity/private activity/runtime and CatalogueDB for shared knowledge; Kysely/pg and separate KyselyMigrator histories. Seven domain contexts and four code layers, explicit repositories/UnitOfWork. Redis cache and limiter instances are separate. RabbitMQ delivers five workload families, including identity-email.jobs; AppDB remains authoritative. Local outboxes/inboxes, idempotency, fenced attempts and first-commit cancellation/publication protect logical effects under at-least-once delivery.

Durable 202 acceptance and separate result observation; owner-scoped foreground SSE with serialized counters, opaque bound cursors, replay and checkpoint/snapshot bootstrap. Bounded read-only QUERY, strict JSON Schema 2020-12/Ajv, OpenAPI/AsyncAPI and RFC 9457-style problems. Actual tool compatibility and exact versions are unverified.

Opaque credentials: 1-hour registered access and 30-day consumer refresh inactivity; weekly per-device fresh verification deferred through ongoing use. Provider accounts reverify through provider, without a mandatory Shufia password. Fresh purpose-specific sensitive grants last at most five minutes. Staff has a distinct realm/package, password plus passkey, 15-minute inactivity/eight-hour absolute sessions, invitation/bootstrap controls, independent review and simpler bounded recovery.

Server append-only security journal records covered invalidations outside PostgreSQL restore; chained records need trusted checkpoints and reconciliation. Restoration advances recovery generation before protected access and reconciles jobs/accounting. Pino/prom-client/Prometheus observability is conditional on version/security/capacity review. No actual application, migrations, infrastructure rollout or runtime tests are created by this documentation.

## Attribution and holds
AM A–G responses include guest recommendations, restart-persistent comparison selection, explicit additional photo associations, local-today purchase defaults, queue-level 18:00/21:00 photo reminders and grouped next-day 18:00 purchase follow-up. The optional engagement extension is accepted by AM only. Those are not silently erased by the newer meeting workbook or promoted to an invented CS approval. The [meeting reconciliation](meetings/2026-12-08/reconciliation.md) identifies where the workbook offers options that overlap those responses.

Initial Lebanon-first/conditional 18+ and English/Arabic/French label-reading targets are AM-attributed directions pending research; do not replace them with a claim of region-wide legal eligibility or verified multilingual OCR. Latest explicit deferrals keep AM-dependent provider/data/model decisions open. Flutter implementation and scientific evidence depth stay team TBD. Retention, deletion/export, external AI transfers, public review policy and real-user training/opt-out evaluation remain held. No required spend beyond domain/server is assumed.

## Delivery status
Final submission date remains 16 April 2027 as recorded in the proposal/design history; past October 24 proposal and December 4 progress milestones are not claimed completed here. This pass adds no hours/deadline plan. The present request authorizes documentation push; merging and deployment are separate actions. [Meeting package](meetings/2026-12-08/README.md) contains all 106 questions/291 options and preserves recommendations as proposals.
