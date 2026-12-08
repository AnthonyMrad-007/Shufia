# HTTP, validation, events and SSE contracts

Version v0.4 | Consolidated 8 December 2026 | Asia/Beirut | Design baseline; implementation pending

## Contract authority
Use reviewed OpenAPI for HTTP and AsyncAPI/event schemas for messaging, with JSON Schema 2020-12 and strict Ajv validation. Exact document/tool versions, formats plugin and type-generation choice remain O07. TypeScript types do not validate JSON. Do not enable automatic coercion, default insertion or unknown-field deletion that changes submitted intent; reject invalid payloads explicitly. Existing `packages/contracts` fragments are historical/synthetic design examples, not a complete API.

## Operation classes
| Class | Contract intent | Side-effect boundary |
| --- | --- | --- |
| GET detail/history/status | Authorized bounded retrieval of existing facts/results | No hidden inference, purchase, reminder or generation creation |
| QUERY structured read | Bounded JSON search over approved product/scan/purchase and scoped staff catalogue/audit views | Safe/idempotent; never a job or inference command |
| POST command | Validated owner/purpose/target, expected revision or idempotency where required | Commit business effect or durable acceptance before success/202 |
| Upload stage/finalize | Owner-bound bounded media transfer then explicit acceptance | Staging is not a scan-processing receipt |
| SSE observation | Authenticate current owner/realm, resume through bounded cursor protocol | Observe existing work, not resubmit it |

QUERY uses `Cache-Control: no-store` and declares `Accept-Query: application/json` where applicable. Do not embed personal searches in public caches or infer support from a standard’s publication. Verify actual gateway, Node/Express, contract generator and mobile client. An incompatible tool requires an explicitly documented fallback/change decision; no fallback is silently adopted here. [RFC 10008](https://www.rfc-editor.org/rfc/rfc10008.html) defines semantics, not tool compatibility.

Endpoint names remain use-case contracts until final API review. Authentication headers must not be replaced with ordinary tokens in query URLs for convenience. Workflow email links use their separately redacted restricted proof flow. Cursor opacity and owner binding do not make a cursor a substitute for authentication.

## Shared representations
UUID strings identify server-issued resources/generations. Positive bigint revisions, event sequence and fencing numbers are canonical decimal strings in JSON. Timestamps carry explicit timezone/UTC semantics with millisecond precision; purchase day is a calendar date, not an arbitrary midnight timestamp. Validation checks lengths, enums, parent membership, media bounds and field state distinctions. Exact scientific DTO fields remain AM-dependent.

## Idempotent commands and safe problems
Same owner/realm/method/concrete target/key plus same validated fingerprint returns the same authorized logical outcome. Different fingerprint/target under a reused identity returns conflict. Never store raw replacement secrets in generic replay bodies. State-sensitive replays still verify access and guest retirement.

| HTTP | Intended meaning |
| --- | --- |
| 400 | Syntax/framing cannot be parsed |
| 401 | Invalid/expired/revoked authentication; typed expiry may enable one coordinated refresh |
| 403 | Valid identity missing permission, fresh purpose proof or required setup completion |
| 404 | Not found or safely concealed unauthorized resource/parent relationship |
| 409 | Expected revision, key fingerprint, conversation busy or recovery-state conflict |
| 413 / 415 | Excessive payload / unsupported media type |
| 422 | Parsed and structurally valid input violates domain rules |
| 429 | Known enforced allowance/abuse limit exceeded |
| 503 | Required authority/limiter/journal/dependency enforcement cannot be established |
| 500 | Safe internal failure; no implementation trace, SQL, secrets or personal content |

Use RFC 9457-style problem bodies with stable application code, safe detail and correlation metadata. Never return a raw provider response or reveal account existence through recovery messages. Distinguish unavailable evidence from not found and unknown compatibility from clear compatibility.

## Durable SSE event journal
An event envelope identifies a stable event, owner/realm, recovery generation, ordered sequence, resource kind/ID/revision and safe payload/reference. Counters are serialized transactionally per owner/realm; publication and event creation cannot be reordered by racing writers. Repeated events use resource revisions/IDs for deduplication. SSE IDs/Last-Event-ID transport a bound opaque cursor, not authority.

At bootstrap, establish an authorized checkpoint then obtain a coherent snapshot and buffer/resume events after that checkpoint so no commit falls into a snapshot/subscription gap. Apply revision rules for overlap. Reconnect authenticates again and resumes only the same owner/realm/generation; foreign/expired/out-of-retention cursor triggers safe recovery/snapshot rather than reading another stream or silently dropping changes.

Bound replay retention, per-client backlog, connection count, payload size, heartbeat/reconnect backoff and bootstrap buffers; numbers are O09/O12. Backpressure closes/requires resync rather than buffering without limit. Event retention is not indefinite personal-data retention. One foreground stream carries relevant status and assistant output under current access; protected output stops when authority expires/is revoked/becomes unavailable. Bytes already transmitted cannot be recalled.

## Assistant stream semantics
Persist server-ordered output/checkpoints and mark incomplete responses when execution terminates early. Reconnect/history returns saved state, not a new generation. Text chunks are not independent business commands. Current context/citations refer to actual stored retrieval input; a content update does not rewrite an older answer’s evidence. Transport disconnect alone does not imply generation cancellation or allowance refund.

## Integration proof still required
Schema/tool conformance, gateway QUERY pass-through, SSE buffering/reconnect, owner-bound cursor rejection, snapshot-gap races, no-store behavior, oversized payloads, access expiration mid-stream and stable error handling are planned acceptance checks. No final endpoint collection, generated client or live network test is shipped by this documentation pass.
