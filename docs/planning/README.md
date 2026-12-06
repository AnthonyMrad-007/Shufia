# Shufia design sprint and team meeting pack

Version v0.3 | Prepared 3 December 2026 at 00:29 EET (UTC+02:00) | NK, AM and CS

Prepared from NK's design discussions for a joint review with partners AM and CS. Meeting date/time and participant availability are not set.

## Architecture refinement dated 6 December 2026

Read the [runtime/access/data specification](../architecture/README.md) and [planned architecture checks](../architecture/verification-matrix-v0.4.md). NK accepted TypeScript for new Express backend code on 6 December; ADR 0001 records it. NK accepted opaque tokens and weekly password prompts on 6 December; ADR 0002, the session-access specification and the [session lifecycle](../architecture/session-lifecycle-v0.4.md) record the decisions, including independent weekly timers across devices and offline captures while sign-in is due. NK accepted the application-versus-catalogue database split on 6 December; ADR 0003 and the data-access specification record it. They are not inferred approvals or implemented components.

## Current design pass updated 5 December 2026

Start with [current baseline v0.4](current-baseline-v0.4.md), [all 32 reconciled responses and remaining dependencies](decision-reconciliation-v0.4.md), [workflow states](workflow-states-v0.4.md), [logical persistence](database-logical-design-v0.4.md) and [HTTP/SSE design](http-sse-design-v0.4.md).
NK requested proceeding from the supplied answers. AM attribution and scientific/privacy/engineering holds remain explicit. The older blanket A–G deferral below is historical; it is not the current status of every subdecision. v0.4 is design advancement, not implementation or joint scientific/legal approval. See [design-pass closeout](design-pass-closeout-v0.4.md) for validation and the next bounded work.

## AM responses updated 4 December 2026

Anthony has now answered all 32 A1–G4 items. Read [AM responses](am-responses-v0.3.md), the [sprint handoff for NK](am-sprint-handoff-v0.3.md) and the [accepted engagement notification design](notification-engagement-proposal-v0.3.md) before using the original deferred statuses below. These record AM's decisions, not presumed NK/CS agreement. Scientific/privacy review and explicitly open details remain dependencies. The historical source snapshots are unchanged.

## Original v0.3 pre-meeting read order
1. [Approved baseline and status rules](approved-baseline-v0.3.md)
2. [Full meeting preparation agenda](team-meeting-agenda-v0.3.md)
3. [Decision worksheet covering A–G](decision-worksheet-v0.3.md)
4. [Architecture blueprint](source-snapshots/architecture-blueprint-v0.3.md)
5. [Conceptual data and ownership model](conceptual-data-model-v0.3.md)
6. [Module contracts and workflow skeletons](module-contracts-v0.3.md)
7. [Security boundaries and verification design](security-boundaries-v0.3.md)
8. [Repository alignment and sprint closeout](sprint-closeout-v0.3.md)
9. [Meeting outcome template](meeting-outcome-template-v0.3.md)

Detailed source context: [decision history](source-snapshots/decision-register-v0.3.md), [feature review](source-snapshots/feature-consistency-review-v0.3.md), [earlier agenda](source-snapshots/team-agenda-history-v0.3.md).

## Authority and status
Explicit user approvals govern the baseline. On 3 December all 32 review items A1–G4 were deferred to the team; recommendations are not approvals. The new architecture, conceptual entities, contracts and security notes are review drafts. A repository merge does not itself constitute product, scientific or privacy approval.

The design-preparation sprint is complete when its documents and checks are complete. The application, final BRD/PRD, physical database and production API remain unfinished. AM's repository scaffold is not a working app.

## Repository context
Reviewed main at [4eb8d085c7bd0a6a7fee629c4ea103fef652f32f](https://github.com/AnthonyMrad-007/Shufia/commit/4eb8d085c7bd0a6a7fee629c4ea103fef652f32f). Use AM's existing apps/mobile, apps/api, services/catalogue-worker, packages/contracts and infra paths. No directory relocation, dataset import, runtime dependency change or production setup is included.

These documents follow the repository's existing LICENSE; no license is changed or granted here. No real profiles, allergy records, private captures, credentials, student IDs or submitted-proposal binary are included.
