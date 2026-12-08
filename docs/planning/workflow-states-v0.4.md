> **Historical / superseded detail — 8 December 2026.** Current acceptance/fencing/cancellation/accounting and identity-email rules supersede earlier lifecycle proposals. See [current specification](../architecture/durable-work-v0.4.md). The original text below is retained for traceability, not new approval.

# Shufia workflow states v0.4

Version v0.4 | Updated 5 December 2026 | Design consolidation

Product directions are traced in [reconciliation](decision-reconciliation-v0.4.md). State names and transaction mechanics below are proposed engineering details; residual R01–R10 remain open.

## 1 Barcode fast path
Validate code/market hints -> authorize guest/consumer request -> catalogue lookup -> match, ambiguous candidates, no match or dependency failure. Ordinary lookup uses request/response, not a photo job. Existing data may be incomplete; return its completeness and provenance without fabricated facts.
A timeout/denial is dependency failure, not authoritative no-match. A read lookup must not itself create a second scan event on refresh/reconnect; an explicit idempotent scan-record command records activity. Exact public route/payload shapes are proposed in the API design.
Unknown/missing/incomplete/different label flow offers retry, manual entry or photo capture. No barcode result implies a successful photo upload.

## 2 Local photo queue and handoff
```mermaid
stateDiagram-v2
    [*] --> pending_upload
    pending_upload --> uploading: allowed connection
    uploading --> accepted: server acceptance confirmed
    uploading --> pending_upload: retryable transfer failure
    pending_upload --> expired: 24 hours elapsed
    pending_upload --> discarded: user discards
    accepted --> [*]
    expired --> [*]
    discarded --> [*]
```
Two pending photo slots and at most two products/photo remain constraints. Pending work survives restart while unexpired. Only a confirmed durable server-acceptance acknowledgement frees a local slot. A lost acknowledgement must be reconciled by idempotent reference before uploading a duplicate.
Expiry during an active transfer, queue scope across devices and accepted-job retention/cancellation remain R03. The diagram deliberately does not choose an uploading-to-expired rule. Store accepted operation references separately from the pending queue; the 24-hour pending expiry does not terminate accepted jobs.
Group-level/region associations explicitly distinguish two products in one photo from multiple views of one product. Association UI is still engineering work. Mobile data remains off by default; permission/connectivity changes re-evaluate queued uploads.

## 3 Accepted work and confirmation
Proposed generic server states: queued -> running -> needs_input / succeeded / failed / cancelled. A needs_input state identifies an owned actionable resource, such as an extraction revision requiring confirmation. A confirmed version may requeue the same logical operation under a new revision, without a terminal operation restarting; exact operation decomposition is reviewed in the contract.
Bind output to product region and exact input revision. Do not hold an active worker lease while waiting for user confirmation. Before scoring, confirm uncertain essential text and evaluate the approved method's input threshold. While R01 is open, do not emit a numerical score.
A successful result may contain insufficient-information or method-pending state. That is not a processing exception or evidence of compatibility.
For two products, publish each successful result immediately; failed cards stay hidden with a brief failure notice/retry. Never block a successful product on the other's retries.

## 4 Retries and cancellation
Initial attempt plus three transient retries is recorded direction. One application-level budget per product operation must coordinate API/worker/provider behavior. Provider adapters must expose retryability; auth failures, invalid input and authoritative no-match are not blind retries.
Timeout/backoff/manual-retry values remain R04. Worker lease recovery and delivery duplicates must not accidentally reset the business retry budget. Keep separate attempt/effect references for orchestration, provider calls and durable publication.
Cancellation is a request, not proof external compute stopped or charges vanished. Late publication must check cancellation/lease/authorization. Accepted-work terminal effects remain R03; completed results are not erased by canceling another job.

## 5 Guest import and declaration conflicts
Prove both identities -> create owned import plan with source/target profile revisions -> preview -> resolve conflicts -> confirm -> commit all selected domain changes and migration outcome atomically -> retire imported guest credential.
Distinct allergies combine; equivalent aliases deduplicate. An unanswered field cannot silently clear an existing allergy. None-declared versus a listed allergy prompts explicit declare/remove/unanswered choice. A raised allergy conflict gates normal application access until explicitly resolved.
Planning/staging is not committed profile mutation. On reconnect, load the same import reference; stale profile revisions require revalidation. Replays return the same migration outcome and cannot migrate a guest to two targets.
Review collisions require user selection of the current review; do not classify them as allergy conflicts automatically. Gate exception routes, stage storage and crash recovery are proposed engineering details, not new product choices.

## 6 History, comparison and feedback
Comparison stores two same-purpose target references and persists across navigation/restart, isolated by user/session. Unknown grouping returns facts without a winner. General score cannot supply a personal winner against conflict/uncertainty.
Historical results retain their displayed date and input references. On opening, compare relevant profile/formulation/evidence versions, flag changes and offer a new assessment. If freshness cannot be checked, do not label historical compatibility current. Retention remains R02.
Scan, purchase, tried and review are independent actions. Purchase date defaults to user-local today and is editable. Registered review revisions point to the formulation/private-input version reviewed; the current-review pointer is separate from immutable revisions. Visibility and exact criteria remain R05.

## 7 Assistant lifecycle
Registered request with current product/two-product comparison -> authorized relevant context retrieval -> usage admission -> model processing/streaming -> complete, incomplete/interrupted or failed output. Read-only behavior is unchanged.
Persist authorized partial output with visible incompleteness. Reconnect observes existing logical work and deduplicates deltas, not a second inference. Duplicate logical requests must not incur duplicate quota debits; provider compute can still have external cost. Reservation/refund semantics and extra-context boundary remain R06.
No privacy/external transfer approval is inferred. Use synthetic context for development while R02 is open.

## 8 Notifications
Service reminders and optional engagement messages have separate controls/purposes. Evaluate current permission, target existence/state, generic-preview policy, deduplication and applicable timing/caps immediately before delivery.
E1: pending-photo queue 18:00/21:00 local, only unexpired waiting photos.
E2: one grouped next-day 18:00 follow-up for viewed products with unanswered purchase status; suppress on answer/dismissal, which is not a purchase inference.
Engagement: optional category, at most two pushes per rolling seven days, at least 72h apart, quiet 21:00–09:00, suppress on scheduled-service-reminder days and other accepted conditions. Do not apply engagement quiet hours to move E1's 21:00 reminder.
Implement no notification campaign in this pass. Future-opportunity suppression identity, timezone collisions, delivery reconciliation and approved measurement remain R08.
