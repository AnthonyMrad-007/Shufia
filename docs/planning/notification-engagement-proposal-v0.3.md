# Notification engagement proposal

Prepared 4 December 2026 following AM's request. Status: accepted by AM on 4 December 2026, including the proposed engagement triggers, controls and initial delivery policy. NK/CS agreement is not assumed; implementation and privacy/measurement checks remain outstanding. AM had previously accepted E1–E3 service reminders. No runtime system or campaign has been created.

## Objective and evidence

Encourage useful return visits: completed product lookups, understood results and completed comparisons. Screen time and notification taps alone are not success.

Two randomized studies provide relevant but indirect evidence:
- Bidargaddi et al. (2018), DOI 10.2196/10123: contextually tailored prompts modestly increased next-day engagement in a workplace wellbeing app. This supports testing relevant prompts, not a claim that personalized Shufia messages are proven effective.
  https://mhealth.jmir.org/2018/11/e10123/
- Bell et al. (2023), DOI 10.2196/38342: notifications increased near-term app opening, but the tested policies did not improve time to disengagement. Opening an app is not evidence of sustained usefulness or retention.
  https://mhealth.jmir.org/2023/1/e38342/

Neither study evaluates Shufia, proves an optimal time/cadence here, or establishes a universal psychological formula. The mechanisms below are design hypotheses to evaluate.

## Message candidates

1. Useful completion: remind a user of a voluntarily saved, unfinished two-product comparison. Deep-link to that comparison. Example after opening the app: “Your comparison is ready to continue.” An incomplete comparison is not described as ready/completed.
2. Relevant novelty: notify only when a previously consulted product actually receives meaningful new information. Say “Product information has been updated—see what changed,” not that it became healthier or dangerous without reviewed evidence.
3. User-chosen cue: optionally let users choose a shopping reminder day/time. No location tracking or automatic shopping inference is required. Example: “Shopping soon? Compare labels before you choose.”
4. Occasional useful learning: optional evidence-reviewed label tips linked to a short explanation and a relevant action. No medical guarantees or unsupported claims about harmful ingredients.
5. Gentle return: at most one initial invitation after seven inactive days, only when a useful destination exists. Do not send empty “we miss you” campaigns.

Examples are copy proposals, not actual product/update claims. Public notification previews remain generic under E3; product-specific details appear only inside an authorized app view.

## Initial delivery policy to test

- Separate, optional “Tips and product updates” permission/category alongside existing E1/E2 switches, governed by the master switch. Do not reinterpret service-reminder consent as engagement consent.
- At most two engagement pushes per rolling seven days, at least 72 hours apart. These are provisional product defaults, not research-established optima.
- Default engagement quiet hours 21:00–09:00 device-local; user can choose delivery preferences.
- Existing E1 photo times and E2 purchase timing remain unchanged. On a day with a scheduled service reminder, suppress engagement pushes instead of adding another interruption.
- Suppress when the app is foregrounded, the target action is complete, data is stale/unavailable, permission is absent or the notification was dismissed for that target.
- After two delivered engagement notifications with no linked action within seven days of each, pause unsolicited engagement messages until a new voluntary app visit or explicit preference change. “No linked action” is not proof the notification was seen.
- Do not send catch-up bursts after reconnect or quiet hours. Expire stale messages.
- Offer snooze, fewer messages and category opt-out; never punish opting out.

AM accepted these initial rules; team alignment and collision/timezone/multi-device tests remain outstanding. User-selected shopping reminders count toward the engagement cap.

## Trigger and delivery contract

Evaluate event -> current permission/preferences -> valid useful destination -> sensitive-content filter -> deduplication/caps/quiet hours -> schedule -> revalidate immediately before delivery.

Use a stable event/logical-recipient deduplication key across retries/devices where an authenticated identity exists. Retired guests receive no further notifications. Clear prior-user notifications on logout/shared-device handoff. Implement invalidation for corrected/deleted records and preference changes.

Keep permitted minimal scheduling metadata and optional engagement measurement separate from public catalogue exports. Do not put allergy declarations, product histories or private photo text in provider payloads/analytics. New telemetry and data-provider choices require privacy review; no existing privacy decision is expanded here.

## Evaluation

Start with transparent rule-based scheduling; do not require reinforcement learning or behavioral profiling for the MVP.

After privacy/measurement approval, randomize eligible users into engagement notifications versus no engagement notifications; keep necessary service reminders unchanged in both groups. Choose sample size and experiment duration from observed baseline/power analysis, not an invented performance promise.

Primary outcomes: useful catalogue/comparison actions and meaningful return activity over defined 7/28-day windows. Also track opt-outs, complaints and excessive notifications. Taps are secondary. Compare groups rather than attributing every return visit to a message. Stop harmful/unhelpful variants.

Avoid guilt, fake urgency, fear about health, fabricated social proof, streak-loss pressure or random rewards designed to prolong use. Trust and task completion are the product advantage.

## Next implementation deliverables

A trigger/state table; scheduling/deduplication design; preference UI; reviewed copy catalogue; minimal measurement plan; permission, timezone, DST, expiry, logout and duplicate-delivery tests. AM accepted the features and initial caps in this document. Subsequent changes need a recorded decision; research claims, exact experiment sizing and implementation verification remain evidence-dependent.
