> **Historical / superseded detail — 8 December 2026.** Current QUERY/validation/SSE cursor/bootstrap rules supersede earlier proposals. See [current specification](../architecture/http-contracts-v0.4.md). The original text below is retained for traceability, not new approval.

# Shufia HTTP and SSE design v0.4

Version v0.4 | Updated 5 December 2026 | Design consolidation

HTTP/SSE direction is recorded in F3; route names, event structure, replay/authentication and lifecycle details below are proposed engineering contracts. This is not a full OpenAPI or running server.

## Proposed HTTP resource boundaries
| Resource family | Responsibility | Access/behavior |
| --- | --- | --- |
| /v1/auth and /v1/guest | Identity/session bootstrap and linking | Provider proof and recovery details R04; never mint staff access from consumer verification |
| /v1/products/lookup | Barcode candidates/results | Authorized guest/consumer; normal request/response; no photo/OCR or implicit duplicate scan write |
| /v1/products and /v1/formulations | Reviewed sourced read models/search | Completeness/status/provenance explicit; no fabricated score |
| /v1/uploads and /v1/captures | Owned photo acceptance/association | Idempotent handoff; expiry-during-transfer R03 |
| /v1/extractions | Extraction output and confirmation | Owned version/revision, explicit essential uncertainty |
| /v1/scans, /v1/purchases, /v1/feedback | Independent activity/experience commands | Registered-only feedback; private provisional targets supported |
| /v1/imports | Preview/conflict/resolution/commit resource | Proof of guest+account; idempotent atomic commit and resumable state |
| /v1/assessments, /v1/comparisons, /v1/recommendations | Versioned result orchestration | Policy-driven; missing method/inputs produce explicit unavailable score |
| /v1/conversations and /v1/messages | Read-only contextual assistant | Registered ownership, logical request identity and configurable allowance |
| /v1/operations/{id} | Durable authorized operation snapshot | Reconnect reads existing work; no inference submission via GET |
| /v1/operations/{id}/events | Proposed SSE progress/answer projection | Authenticate and authorize before streaming/replay; no grant from operation ID alone |
| /v1/staff | Independent capability-specific commands | Staff identity/2FA, separate publication reviewer |
| /v1/notifications | Preferences and authorized scheduling status | No service/engagement permission conflation |

Exact request schemas, pagination, provider error mapping and authentication ceremonies still need a complete API specification.

## SSE proposal
Use UTF-8 text/event-stream with typed event names and stable event IDs. A proposed event envelope carries operation reference, monotonic per-operation sequence, safe event type and authorized payload. Avoid exposing private ownership IDs/provider secrets as cursor content.
Possible event types: operation.snapshot, operation.stage, input.required, answer.delta, answer.incomplete, operation.completed, operation.failed, operation.cancelled. Names and payloads are draft.
Native mobile streaming must support the selected authorization method. Do not place reusable session credentials in query strings. Do not assume browser EventSource header capabilities are the Flutter client's API; choose/test the actual client separately.

## Reconnect and replay
Client reconnect supplies the last processed event reference, proposed through Last-Event-ID. Authorize current principal/session and operation first. Replay only retained authorized events after that reference. A cursor from another operation must fail without exposing private data.
Replay horizon, stream/session renewal and event retention are R02/R04/R06 values. If history is unavailable, return a typed resynchronization requirement and retrieve durable operation/message state; do not restart inference or append duplicated answer chunks.
Client deduplicates event IDs; streamed answer deltas reference a message/offset. Partial output is visibly incomplete until an authoritative completion outcome.
Transport disconnect is not automatic cancellation. Cancellation has an explicit authorized command and acknowledged durable outcome; provider work/billing may already have occurred. Terminal effects remain R03/R06.
Recheck access before replay/publication and terminate disallowed live streams according to the session/policy contract. A long-lived socket cannot preserve revoked access.

## Idempotency, admission and accounting
Idempotency scope includes actor, method/command, concrete target/path parameters, relevant content digest and key. Authorization is rechecked on replay. Separate logical assistant request from provider attempts and SSE reconnects.
A proposed durable usage reservation/reconciliation reference prevents duplicate quota charges for the same logical request; exact unit/window/reservation/refund semantics remain R06. Redis request admission alone is not proof of durable cost accounting.
Known exceeded policy limit returns a distinct throttling outcome with retry guidance; limiter/dependency failure is unavailable, not fabricated quota exhaustion. Values/backoff and manual retry policies remain R04.

## Reviewable schema fragments
[Operation fragment](../../packages/contracts/schemas/operation.v0.4.schema.json) encodes conditional state fields. [Assessment fragment](../../packages/contracts/schemas/assessment-summary.v0.4.schema.json) encodes unavailable-score and coverage safeguards. [Declaration fragment](../../packages/contracts/schemas/declaration-domain.v0.4.schema.json) keeps declared/none/unanswered input consistent.
These are Draft 2020-12 structural proposals. They cannot prove ownership, method approval, source rights, semantic ingredient applicability, retention or quota correctness. No full API/client is generated from them.

## Primary format references
- WHATWG server-sent events: https://html.spec.whatwg.org/multipage/server-sent-events.html
- JSON Schema Draft 2020-12 core: https://json-schema.org/draft/2020-12/json-schema-core
These support format details, not Shufia policy approval or implementation readiness.
