# Shufia meeting decision worksheet

Version v0.3 | Prepared 3 December 2026 at 00:29 EET (UTC+02:00) | NK, AM and CS

All 32 items remain deferred until the team records an outcome. Suggested discussion leads are proposals, not assignments or assumed availability. Recommendations remain in the [source review](source-snapshots/feature-consistency-review-v0.3.md).

## Group A

| ID | Question | Required record | Discussion lead proposal | Status |
| --- | --- | --- | --- | --- |
| A1 | What does the score mean, what contributes, and how is food nutrition treated? | Scoring method and source evidence | AM/team | Deferred to team |
| A2 | When must a provisional/incomplete product have no numerical score? | Minimum usable inputs and missing-data outcome | AM/team | Deferred to team |
| A3 | What compatibility/recommendations are allowed when declarations are unanswered? | Unknown-state and eligibility rule | All | Deferred to team |
| A4 | Which choices are hard restrictions and which are soft ranking preferences? | Preference type/merge semantics | All with AM | Deferred to team |
| A5 | How does a private ingredient correction affect identity and scoring? | Private version/provenance rule | All with AM | Deferred to team |
| A6 | Can a high score ever imply better for a user with conflict or uncertainty? | Comparison/recommendation conflict rule | All | Deferred to team |

## Group B

| ID | Question | Required record | Discussion lead proposal | Status |
| --- | --- | --- | --- | --- |
| B1 | What is the event order for auto-upload, OCR confirmation and assessment? | Approved capture workflow | NK/CS proposal | Deferred to team |
| B2 | How are product regions and multiple label photos associated? | Association model and user flow | NK/CS proposal | Deferred to team |
| B3 | Does a successful product display immediately while the other fails? | Partial-success timing; failed-card rule retained | All | Deferred to team |
| B4 | Are there four total attempts, what is retried, and what is the time budget? | Retry count/unit/timers/manual retry | All | Deferred to team |
| B5 | When does queue capacity free, where is it counted, and what expires? | Queue handoff/expiry state table | All | Deferred to team |
| B6 | What happens on full queue, unreadable/extra products, cancel or restart? | Failure/resume outcome matrix | All | Deferred to team |

## Group C

| ID | Question | Required record | Discussion lead proposal | Status |
| --- | --- | --- | --- | --- |
| C1 | What are guest capabilities and quotas, including onboarding/ratings? | Guest/registered capability matrix | All | Deferred to team |
| C2 | What is a genuine declaration conflict rather than additive allergies? | Merge/normalization examples | All | Deferred to team |
| C3 | When is import committed and how does the allergy gate survive interruption? | Import/gate transaction behavior | All | Deferred to team |
| C4 | How are guest ownership, recovery, shared devices and migration verified? | Security/lifecycle policy | All after research | Deferred to team |
| C5 | How are consumer sign-in providers linked and concurrent profiles handled? | Linking and concurrency policy; staff stays independent | All | Deferred to team |

## Group D

| ID | Question | Required record | Discussion lead proposal | Status |
| --- | --- | --- | --- | --- |
| D1 | How many comparison slots, what grouping and what persists? | Comparison structure/state rules | All | Deferred to team |
| D2 | How do old results behave after profile/formulation/evidence changes? | History/current-result policy | All | Deferred to team |
| D3 | How do current reviews relate to formulations and merged provisional products? | Review identity/collision rules | All | Deferred to team |
| D4 | How are dates and scanned/bought/tried/rated relationships handled? | Activity/criteria matrix; no stores/prices | All | Deferred to team |
| D5 | What context, multi-product bounds, quota accounting and interruption behavior apply? | Assistant context/usage contract | All with resource evidence | Deferred to team |

## Group E

| ID | Question | Required record | Discussion lead proposal | Status |
| --- | --- | --- | --- | --- |
| E1 | Are capture reminders queue-level/device-local and how do permissions work? | Reminder schedule/aggregation | All | Deferred to team |
| E2 | What does one purchase reminder count and when is it sent/suppressed? | Trigger, deduplication and timing | All | Deferred to team |
| E3 | Which notification controls are independent? | Settings/control matrix | All | Deferred to team |

## Group F

| ID | Question | Required record | Discussion lead proposal | Status |
| --- | --- | --- | --- | --- |
| F1 | Who provisions staff/2FA/recovery and who can publish whose changes? | Access and publication matrix | All | Deferred to team |
| F2 | What aggregates, geography and acquisition fields are required? | Metrics/collection definitions | All | Deferred to team |
| F3 | What needs live progress, reconnect, replay and cancellation? | Transport requirements before selecting protocol | All | Deferred to team |

## Group G

| ID | Question | Required record | Discussion lead proposal | Status |
| --- | --- | --- | --- | --- |
| G1 | Which countries/ages/data flows are allowed and what research is required? | Country/privacy/legal review actions | All after research | Deferred to team |
| G2 | Which categories, label languages and demo coverage are supported? | Bounded coverage matrix; edge-category choices | All with AM | Deferred to team |
| G3 | What reputation features, evaluation targets and budgets are approved? | Feedback/ML/evaluation/resource decisions | All | Deferred to team |
| G4 | How do statuses, document supersession and technology licensing stay consistent? | Authority/status rules and rights checklist | All | Deferred to team |

## Recording an outcome
For each ID record the exact rule/continued deferral, evidence, rationale, participants agreeing, dissent/conditions, linked requirement/entity/API, action owner and agreed follow-up date. Use the [outcome template](meeting-outcome-template-v0.3.md). Do not replace status merely because a proposal looks technically convenient.
