# AM decision handoff for NK

Updated 4 December 2026. Intended reader: NK / N9o-Codes. Source: Anthony's responses to all 32 items in the [decision worksheet](decision-worksheet-v0.3.md). Full responses: [AM decisions](am-responses-v0.3.md). Notification extension: [accepted engagement design](notification-engagement-proposal-v0.3.md).

## Status and authority
AM has answered every worksheet item. Some answers explicitly retain research or engineering dependencies. Do not mark the scoring formula, privacy review or unknown budgets complete simply because the questionnaire is complete. NK/CS agreement must be recorded separately. This is a planning handoff, not a claim of working features or authorization to deploy.

The original v0.3 planning pack is preserved. Its blanket A–G deferral remains historical context for AM; the response file supplies AM's subsequent positions. Reconcile the baseline/contracts with these decisions and record any actual team disagreements.

## Accepted direction

| IDs | Direction |
| --- | --- |
| A1–A6 | Evidence-based assessment ambition; numerical methodology still open. Explicit incomplete/partial/unknown states, hard restrictions versus soft preferences, private corrected inputs, no suitability winner overriding conflict or uncertainty. |
| B1–B6 | Barcode lookup fast path; label-upload/OCR fallback. Two pending photos, two products per photo, 24-hour pending retention, confirmed association, immediate partial success, coordinated initial attempt plus three transient retries. |
| C1–C5 | Useful synchronized guest experience; registered-only review submission/chatbot. Explicit declaration merge/conflict resolution, atomic resumable import, ownership proof, independent staff identity and safe account linking/concurrency. |
| D1–D5 | Two same-purpose comparison slots with persistence; dated history plus current reassessment; version-linked reviews; separate scan/bought/tried/review activity; registered read-only cited assistant with scoped personal context. |
| E1–E3 | Local-time photo reminders, one grouped next-day purchase follow-up, separate controls and private previews. Engagement extension includes useful triggers, optional category, caps, suppression and evaluation. |
| F1–F3 | Staff roles and 2FA/recovery; separate publication reviewer; aggregate usage metrics, optional broad geography; HTTP/SSE direction with durable job/reconnect state. |
| G1–G4 | Lebanon first, conditional 18+ launch direction; food/non-medical personal care, English UI and tested multilingual label targets; structured ratings first; evidence-based evaluation and explicit budget/license/authority checks. |

## Recommended next sprint outputs

These are proposed planning outputs, not invented team assignments or deadlines.

1. Update requirements/state tables and conceptual/API contracts against the accepted decisions. Mark what is still conditional.
2. Define a bounded implementation sprint, preferably catalogue integration and scan -> barcode lookup -> sourced result, with missing/conflicting/unknown states and synthetic personal fixtures.
3. Preserve existing monorepo paths. Review the latest reconstructed catalogue code/checkpoints before integration; do not substitute the old 500-record package or place bulk data in Git.
4. Specify event order, ownership and failure/retry/idempotency rules before implementing guest import, capture jobs or streaming.
5. Identify acceptance checks and explicit dependencies for every proposed task. Separate implemented, tested, proposed and blocked statuses.
6. Record staff bootstrap/recovery ownership, dependency/license review and review/merge responsibilities when actually agreed.

## Open dependencies
- A1 formula, scale, weights, evidence hierarchy, nutrition contribution, scientific validation and minimum score inputs.
- Retry timing/manual retry limits, expiry during upload, accepted-job lifecycle/retention/cancellation.
- Guest quotas/retention/recovery detail and transactional conflict staging.
- Rating criteria/visibility/moderation; chatbot allowance units/window, accounting and provider/context controls.
- Staff administrators/bootstrap/lost-2FA recovery; analytics metric definitions, retention, geography and suppression thresholds.
- Launch privacy/legal/age review, consent, hosting, processors and external personal-data transfers.
- OCR language accuracy, real Lebanese scan/test coverage, model evaluation targets and actual resource budgets.
- Notification implementation/testing/measurement; accepted notification defaults are not measured optimal values.

No fixed deadlines, staffing commitments or numerical quality targets are invented here. Upstream catalogue collection remains paused unless separately authorized. No deployment or paid services are enabled. Do not publish private profiles, capture payloads or secrets in planning documents.
