# Shufia — team meeting brief and decision workbook

8 December 2026 · Asia/Beirut · v0.3

**Discussion draft. No new team decision or GitHub change is made by this document.**

Prepared for NK, AM and CS. 106 questions · 291 options · 10 groups · all 32 original A–G items mapped.

## Meeting purpose

Resolve evidence-ready choices, preserve approved constraints, assign owners to evidence gaps and produce a traceable basis for the official requirements/design set. No timeline or implementation-management plan is introduced.

## Suggested discussion order

| Order | Topic | Cards | Outcome |
| --- | --- | --- | --- |
| 1 | Confirm the baseline and authority | G05–G10 | Accept the record method; confirm proposal obligations and preserve GitHub freeze. |
| 2 | Hear AM’s evidence, or retain holds | G07; D01–D12; G01–G04 | Do not choose source-dependent schemas, scores or models without the evidence. |
| 3 | Resolve scientific meaning and eligibility | S01–S11 | Choose claim depth, hard/soft semantics and decision rules; keep numerical methods conditional. |
| 4 | Resolve privacy and community boundaries | P01–P11; F01–F09 | Decide research paths and current release boundaries; retain later training-policy hold. |
| 5 | Choose mobile and guest experience | U01–U12; I01–I11 | Review concrete flows, admin platform and Flutter candidates; keep approved session behavior. |
| 6 | Set ML and assistant evidence path | M01–M10 | Choose baseline/evaluation approach and condition model placement on rights/capacity. |
| 7 | Approve feasibility probes and verification | O01–O12; V01–V08 | Name evidence owners, compatibility probes and acceptance criteria; do not invent measurements. |
| 8 | Read back outcomes | All selected cards | Record adopted option, conditions, evidence and owner; distinguish closed from deferred. |

## Inputs to bring

- AM: API contracts, representative responses, errors/quotas, regional coverage, commercial use, cache/storage and redistribution terms; exact software/model/data rights.
- NK, AM and CS: available demo devices, server specification/access, course/advisor rubric, unresolved UX/policy preferences and decision owners.
- If a required input is absent, record a hold and the missing evidence rather than approving an assumption.

## Comparison method

This is the complete open-decision inventory identified in the reviewed sources and visible design conversation, not a claim that every future implementation detail is known.

Every question has 2–3 options and one proposed best fit. Recommendations are design judgments. No option has been selected by the team in this pack.

Approved constraints, no-extra-budget operation and compatible external rights are hard gates. A strength elsewhere cannot compensate for a conflict or an unresolved mandatory gate.

Fits means the option is consistent at the level being compared; it does not certify deployment capacity, legal compliance or software safety. Conditional/Verify/Unknown means evidence is still required.

Strong/Mixed/Risk/Weak compare expected design effects. They are qualitative assessments, not measured test results. “No new external rights” means that option adds no separate rights choice; existing dependencies still require review.

No numerical weights or total score are used. Where comparable evidence is missing, the recommendation stays conditional. Compatible options may be combined, but the adopted combination and rationale must be recorded.

AM-dependent decisions remain deferred until source/API evidence arrives. Flutter implementation decisions and scientific evidence depth remain team TBD. User-data training policy remains expressly deferred.

References beginning A–G point to the original consistency review. Dnn refers to the historical decision register; other requirement IDs are approved chat specification identifiers, pending reconciliation into final documents.

| Code | Criterion | Question |
| --- | --- | --- |
| K | Approved constraints | Does it preserve the decisions already accepted? |
| C | No-extra-budget fit | Can it operate without mandatory spend beyond domain/server? |
| R | External rights | Are software, data, model and redistribution rights established? |
| S | Security / privacy | Does it contain exposure, abuse and ownership risks? |
| U | Product / UX value | Does it make the intended task useful and understandable? |
| F | Delivery feasibility | Is it tractable with the actual people, server and devices? |
| E | Evidence integrity | Does it preserve provenance, uncertainty and credible evaluation? |
| M | Maintainability | Can the team change, operate and explain it later? |

## Approved baseline — reference, not a vote

### Product and scope

Shufia; distinct Shufia Admin mobile package. Android consumer demonstration required; English core, Arabic UI optional. Packaged food and nonmedical/nonprescription hygiene/cosmetics with bounded supported coverage. Search by name, brand and category; label mismatch reporting.

### Scanning and queue

One barcode/label feature; at most two products per photo and two pending photos per device. 24-hour local unaccepted-capture TTL; Wi-Fi automatic upload, cellular off by default. Show a successful product immediately without forcing correction of its failed sibling. Initial attempt plus three transient retries per product; manual retry creates new work.

### Identity and sessions

Opaque tokens; registered access 1 hour, consumer refresh inactivity 30 days; independent multi-device weekly fresh verification deferred through ongoing use. Fresh password/passkey/provider proof for sensitive actions, 5-minute purpose-specific grant; local biometrics alone are not server proof. Offline captures allowed when verification is due.

### Staff

Separate realm, mobile package and sessions, even when email matches. Password plus staff passkey; 15-minute inactivity, 8-hour absolute session. Invitation-only after restricted bootstrap; Contributor/Reviewer/Administrator additive roles, no self-review and last-admin protection. Recovery preserves roles and independent approval boundaries.

### Product information

General numeric score, personal compatibility, preference prediction and consumer 1–5 ratings are distinct. Private provisional items and versioned corrections do not auto-publish. Date/version-pinned history, explicit uncertainty and reassessment; scientific method and thresholds still held.

### Consumer activity

Optional dated repeated purchases without stores/prices; purchase and use are distinct. Registered optional feedback, including products tried without buying. One current review per product with retained revisions. Same-functional-group two-slot comparison; contextual Ask Shufia entry points.

### Guests and onboarding

Server-synced pseudonymous guest ownership requires secret proof. Explicit unanswered versus none declared. Import to new or existing consumer account, AND constraints, atomic transfer/retirement and explicit allergy-conflict gate; dismissing the conflict prompt does not remove the gate.

### Ask Shufia and ML

Registered read-only assistant, automatic authorized context from profile/scans/purchases/ratings, one active generation per conversation and rolling usage accounting. Retrieval/citations and abstention are required. Actual trained recommendation ML evaluated against a baseline; real-user training eligibility and opt-out policy remain held.

### Backend and data

TypeScript Express/Node; separate PostgreSQL AppDB and CatalogueDB. Kysely/pg with separate strict migration streams; module-owned SQL and UnitOfWork. Seven domain contexts, domain/application/infrastructure/transport layers. Redis cache and rate-limiter instances are separate; RabbitMQ is the approved broker.

### Durable work and contracts

AppDB-authoritative jobs/attempts/idempotency, local transactional outboxes/inboxes and at-least-once delivery with fencing. Five workload queues including identity-email.jobs. Long work acknowledged after durable acceptance then returned over a separate connection. Owner-scoped SSE and replay/snapshot recovery; bounded read-only QUERY; JSON Schema 2020-12/Ajv, OpenAPI/AsyncAPI and RFC 9457 errors.

### Security and recovery

Purpose/realm-separated verifiers; no raw tokens in persistent payloads/logs. Protected server append-only HMAC-chained security journal with trusted checkpoints; replay before restored identity access. Queued sensitive commands bind proof at acceptance and recheck current execution authority. Threat controls are planned, not tested.

### Constraints and change control

No required budget beyond domain/server; exact dependency, model and dataset rights must fit. All AM-dependent selections remain deferred. Flutter implementation choices and scientific evidence depth are meeting TBD. No GitHub write, sync, merge or push is authorized by this meeting preparation.

## Decision index

| Group | Questions | IDs |
| --- | --- | --- |
| Scope and governance | 10 | G01, G02, G03, G04, G05, G06, G07, G08, G09, G10 |
| Catalogue, APIs and scanning | 12 | D01, D02, D03, D04, D05, D06, D07, D08, D09, D10, D11, D12 |
| Science, scores and personalization | 11 | S01, S02, S03, S04, S05, S06, S07, S08, S09, S10, S11 |
| Privacy, legal policy and analytics | 11 | P01, P02, P03, P04, P05, P06, P07, P08, P09, P10, P11 |
| Mobile UX and Flutter decisions | 12 | U01, U02, U03, U04, U05, U06, U07, U08, U09, U10, U11, U12 |
| Guests, identity and sensitive workflows | 11 | I01, I02, I03, I04, I05, I06, I07, I08, I09, I10, I11 |
| Purchases, feedback and community | 9 | F01, F02, F03, F04, F05, F06, F07, F08, F09 |
| Machine learning and Ask Shufia | 10 | M01, M02, M03, M04, M05, M06, M07, M08, M09, M10 |
| Operations, contracts and security tooling | 12 | O01, O02, O03, O04, O05, O06, O07, O08, O09, O10, O11, O12 |
| Evaluation, acceptance and final preparation | 8 | V01, V02, V03, V04, V05, V06, V07, V08 |

## Scope and governance

### G01 — What exact product categories enter the demonstration catalogue?

**Status:** AM + team · **Trace:** G2; BR01; SCN01

**Approved constraint / boundary:** Packaged food and nonmedical, nonprescription hygiene/cosmetics are core; coverage is bounded, not universal.

**Option A — Representative subset of both groups.** Cover several everyday foods and hygiene types with verified data; narrower breadth supports deeper integration and testing.

**Option B — Broad sample across all eligible categories.** Shows variety, but sparse evidence and taxonomy gaps make consistency harder to demonstrate.

**Option C — Food only for the final demo.** Simplifies coverage but omits the approved hygiene scope unless the team formally changes it.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Fits | Conflicts |
| No-extra-budget fit | Conditional | Conditional | Fits |
| External rights | Verify | Verify | No new external rights |
| Security / privacy | Strong | Mixed | Strong |
| Product / UX value | Strong | Strong | Mixed |
| Delivery feasibility | Mixed | Risk | Strong |
| Evidence integrity | Strong | Mixed | Mixed |
| Maintainability | Strong | Mixed | Weak |

**Proposed best fit: A.** A preserves both core product groups while allowing a defensible coverage boundary.

**Evidence / closure requirements:** AM: coverage, permitted data use and evidence availability by category; team: named inclusions and exclusions.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### G02 — How are edge categories admitted or excluded?

**Status:** Team + research · **Trace:** G2; D15

**Approved constraint / boundary:** Prescription and medical products are excluded; supplements, infant products, pet food, alcohol and other edge cases remain undecided.

**Option A — Explicit allowlist with a reviewed expansion process.** List supported categories and explain unsupported items; prevents accidental medical or specialist claims.

**Option B — Broad inclusion with exception rules.** More flexible, but ambiguous categories can enter before their rules and evidence are reviewed.

| Criterion | A | B |
| --- | --- | --- |
| Approved constraints | Fits | Fits |
| No-extra-budget fit | Fits | Conditional |
| External rights | No new external rights | No new external rights |
| Security / privacy | Strong | Mixed |
| Product / UX value | Strong | Strong |
| Delivery feasibility | Strong | Risk |
| Evidence integrity | Strong | Risk |
| Maintainability | Strong | Mixed |

**Proposed best fit: A.** A provides a clear scope boundary; each edge category can be considered separately when evidence exists.

**Evidence / closure requirements:** Team: per-category decision and rationale; AM: source coverage; advisor: any proposal interpretation needing confirmation.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### G03 — Which platform is required for the separate admin app?

**Status:** Team; Flutter TBD · **Trace:** F1; ADM01; D01

**Approved constraint / boundary:** Consumer Android is the required demonstration platform. Staff must use a distinct mobile package and identity realm on the same server.

**Option A — Android admin demonstration.** Aligns with the required consumer platform and limits device-specific work.

**Option B — Android and iOS admin demonstration.** Expands device access but requires additional build, authentication and device validation.

**Option C — Defer admin platform choice until team device review.** Keeps the separate mobile admin requirement intact, but blocks concrete platform testing.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Fits | Fits |
| No-extra-budget fit | Conditional | Conditional | Fits |
| External rights | Verify | Verify | No new external rights |
| Security / privacy | Strong | Mixed | Strong |
| Product / UX value | Strong | Strong | Mixed |
| Delivery feasibility | Strong | Risk | Unknown |
| Evidence integrity | Mixed | Mixed | Mixed |
| Maintainability | Strong | Strong | Mixed |

**Proposed best fit: A.** A is the smallest platform commitment consistent with the approved separate admin application; it remains a proposal.

**Evidence / closure requirements:** Team device inventory; build/signing capabilities and no-extra-budget feasibility. Consumer iOS is not reintroduced as core.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### G04 — What is the English launch boundary for label-reading languages?

**Status:** AM + team · **Trace:** G2; SCN01

**Approved constraint / boundary:** English UI is core and Arabic UI is optional. Label language support is a separate capability, not implied by UI language.

**Option A — English labels, with explicit unsupported-language handling.** Creates a measurable extraction baseline; may limit Lebanese-market coverage.

**Option B — English and Arabic label extraction.** Better local relevance, conditional on model rights, mixed-script accuracy and server feasibility.

**Option C — English, Arabic and French extraction.** Matches more regional labels but adds recognition and normalization evaluation.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Conditional | Conditional |
| No-extra-budget fit | Conditional | Conditional | Conditional |
| External rights | Verify | Verify | Verify |
| Security / privacy | Mixed | Strong | Strong |
| Product / UX value | Strong | Strong | Mixed |
| Delivery feasibility | Mixed | Unknown | Risk |
| Evidence integrity | Strong | Mixed | Mixed |
| Maintainability | Strong | Strong | Mixed |

**Proposed best fit: A.** Use A as the provisional evaluation baseline; choose B only if AM produces suitable evidence. This does not decide Arabic interface work.

**Evidence / closure requirements:** Representative local labels by script, OCR accuracy and normalization tests, model licenses and resource measurements.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### G05 — How will the team reconcile stale documents before any later repository sync?

**Status:** Team · **Trace:** G4; BR09

**Approved constraint / boundary:** Latest explicit approvals and deferrals override historical drafts. GitHub remains frozen until NK explicitly authorizes writes.

**Option A — Decision register as authority, with a source-to-document change map.** Preserves approved decisions and lists exact BRD/PRD/design changes for a later authorized update.

**Option B — Rewrite all documents together after the meeting.** Can produce a coherent set, but makes tracing individual changes harder without a register.

| Criterion | A | B |
| --- | --- | --- |
| Approved constraints | Fits | Fits |
| No-extra-budget fit | Fits | Fits |
| External rights | No new external rights | No new external rights |
| Security / privacy | Strong | Strong |
| Product / UX value | Strong | Mixed |
| Delivery feasibility | Strong | Mixed |
| Evidence integrity | Strong | Mixed |
| Maintainability | Strong | Strong |

**Proposed best fit: A.** A supplies an auditable basis for later editing without treating this meeting pack as repository authorization.

**Evidence / closure requirements:** Team confirms authoritative register and unresolved conflicts; record source, superseded text and affected artifact for every change.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### G06 — How should ownership of meeting decisions be recorded?

**Status:** Team · **Trace:** G4; BR09

**Approved constraint / boundary:** AM owns API/source research. No additional implementation ownership is inferred for NK or CS.

**Option A — Name one accountable decision owner and evidence contributor per item.** Makes follow-up clear while allowing the whole team to approve the outcome.

**Option B — Keep all decisions jointly owned.** Simple to start, but unresolved evidence may have no clear person responsible for bringing it back.

| Criterion | A | B |
| --- | --- | --- |
| Approved constraints | Fits | Fits |
| No-extra-budget fit | Fits | Fits |
| External rights | No new external rights | No new external rights |
| Security / privacy | Strong | Strong |
| Product / UX value | Strong | Mixed |
| Delivery feasibility | Strong | Mixed |
| Evidence integrity | Strong | Mixed |
| Maintainability | Strong | Weak |

**Proposed best fit: A.** A reduces ambiguity; leave names unassigned until the team agrees them.

**Evidence / closure requirements:** Team fills owner, evidence contributor, accepted option and rationale; this is not a schedule or hours estimate.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### G07 — What qualifies a research-dependent decision as ready to close?

**Status:** AM + team · **Trace:** G4; BR06; BR08

**Approved constraint / boundary:** Everything depending on AM research/API discovery stays deferred until the evidence is delivered.

**Option A — Written contract, rights and sample-data review plus an integration probe.** Tests the assumptions used by schemas, adapters and the budget before selection.

**Option B — Documentation review only, followed by conditional selection.** Quicker, but leaves response shape, regional coverage and operational behavior unverified.

**Option C — Choose from popularity or an advertised free tier.** Cannot establish commercial rights, durability or a no-extra-budget operating path.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Fits | Conditional |
| No-extra-budget fit | Conditional | Conditional | Conditional |
| External rights | Verify | Verify | Unknown |
| Security / privacy | Strong | Mixed | Risk |
| Product / UX value | Strong | Mixed | Strong |
| Delivery feasibility | Mixed | Unknown | Risk |
| Evidence integrity | Strong | Mixed | Risk |
| Maintainability | Strong | Mixed | Weak |

**Proposed best fit: A.** A best supports a serious product; an unavailable probe must remain a named unresolved condition, not a pass.

**Evidence / closure requirements:** AM evidence pack: terms/version/date, endpoints, schemas, example failures, quotas, caching/redistribution rules and regional samples.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### G08 — How will course objectives become demonstrable acceptance evidence?

**Status:** Team · **Trace:** BR06; BR09; NFR08

**Approved constraint / boundary:** The aim includes DDD, OOP, data structures, distributed computing, networking, security, database design, UI/UX, ML and systems integration.

**Option A — Map each course objective to an actual feature, design artifact and demonstration.** Shows why a design exists and what evidence proves its behavior without adding gratuitous infrastructure.

**Option B — Maintain a standalone list of technologies and course names.** Easy to write, but weak evidence of applied principles or working behavior.

| Criterion | A | B |
| --- | --- | --- |
| Approved constraints | Fits | Fits |
| No-extra-budget fit | Fits | Fits |
| External rights | No new external rights | No new external rights |
| Security / privacy | Strong | Strong |
| Product / UX value | Strong | Mixed |
| Delivery feasibility | Strong | Weak |
| Evidence integrity | Strong | Risk |
| Maintainability | Strong | Weak |

**Proposed best fit: A.** A ties academic coverage to the approved architecture rather than rewarding tool count.

**Evidence / closure requirements:** Advisor rubric if available; team-approved mapping, such as outbox/retries for distributed work and ML versus baseline for learning.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### G09 — What is the policy for accepting a new software dependency?

**Status:** Team + research · **Trace:** G4; BR08; NFR11–12

**Approved constraint / boundary:** Open-source technology with compatible commercial/redistribution rights and no mandatory spend beyond domain/server is required. Free-of-charge is not sufficient.

**Option A — Record exact version, license, obligations, maintenance and security review.** Provides a reproducible admission gate; model weights, fonts, data and plugins need their own rights checks.

**Option B — Allow only familiar project names without version-level review.** Less paperwork, but editions, plugins and changing licenses can invalidate the assumption.

| Criterion | A | B |
| --- | --- | --- |
| Approved constraints | Fits | Conditional |
| No-extra-budget fit | Conditional | Conditional |
| External rights | Verify | Unknown |
| Security / privacy | Strong | Risk |
| Product / UX value | Strong | Strong |
| Delivery feasibility | Mixed | Mixed |
| Evidence integrity | Strong | Risk |
| Maintainability | Strong | Weak |

**Proposed best fit: A.** A is the best fit. Passing the review is not a guarantee of safety, and transitive dependencies remain in scope.

**Evidence / closure requirements:** Dependency inventory/SBOM, license texts, release/support status, advisories and compatible redistribution plan.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### G10 — Which document package is required before implementation is considered specified?

**Status:** Team · **Trace:** BR09; G4

**Approved constraint / boundary:** The request covers official BRD, PRD, design, database design, pseudocode, frontend/backend structure and threat model.

**Option A — One linked specification set with requirement and decision IDs.** Includes data dictionary, API/events, states, security, evaluation, UX flows and operational acceptance evidence.

**Option B — Independent documents without a common traceability map.** Allows parallel writing but creates conflicting names, states and acceptance criteria.

| Criterion | A | B |
| --- | --- | --- |
| Approved constraints | Fits | Fits |
| No-extra-budget fit | Fits | Fits |
| External rights | No new external rights | No new external rights |
| Security / privacy | Strong | Strong |
| Product / UX value | Strong | Mixed |
| Delivery feasibility | Mixed | Mixed |
| Evidence integrity | Strong | Risk |
| Maintainability | Strong | Weak |

**Proposed best fit: A.** A keeps the full deliverable set coherent. This meeting pack is preparation, not a claim that all those final documents already exist.

**Evidence / closure requirements:** Team agrees document index, owners and completion checks; preserve explicitly deferred sections rather than inventing their content.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

## Catalogue, APIs and scanning

### D01 — What is the acquisition strategy for the bounded catalogue?

**Status:** AM + team · **Trace:** G2; BR01; BR06

**Approved constraint / boundary:** Real integration and a curated demo catalogue are required; no specific public API is selected.

**Option A — Public source adapters plus curated, reviewed records.** Demonstrates live integration while giving the demo a known supported dataset.

**Option B — Public APIs only.** Less manual maintenance, but missing labels, regional gaps or outages can dominate the experience.

**Option C — Curated data only.** Stable demonstration data, but does not by itself satisfy the intended external integration evidence.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Conditional | Conditional |
| No-extra-budget fit | Conditional | Conditional | Conditional |
| External rights | Verify | Verify | Verify |
| Security / privacy | Strong | Mixed | Strong |
| Product / UX value | Strong | Strong | Strong |
| Delivery feasibility | Mixed | Unknown | Strong |
| Evidence integrity | Strong | Mixed | Mixed |
| Maintainability | Strong | Mixed | Weak |

**Proposed best fit: A.** A balances demonstration reliability and genuine integration, conditional on source permissions.

**Evidence / closure requirements:** AM source coverage, contracts, rights and failure behavior; identify which demo records come from each source.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### D02 — How are conflicting product facts resolved across sources?

**Status:** AM + team · **Trace:** A5; BR01; D32

**Approved constraint / boundary:** Provenance and versioned facts are required; silent blending must not create unsupported ingredient lists.

**Option A — Field-level provenance and a reviewed precedence/conflict policy.** Retains disagreements and enables traceable resolution; requires richer mapping.

**Option B — Prefer one designated source per category.** Simpler to maintain, but can discard a better local formulation from another source.

**Option C — Always use the newest response.** Simple, but response recency alone does not establish formulation correctness.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Fits | Conditional |
| No-extra-budget fit | Conditional | Conditional | Conditional |
| External rights | Verify | Verify | Verify |
| Security / privacy | Strong | Mixed | Mixed |
| Product / UX value | Strong | Strong | Strong |
| Delivery feasibility | Mixed | Mixed | Strong |
| Evidence integrity | Strong | Mixed | Risk |
| Maintainability | Strong | Mixed | Weak |

**Proposed best fit: A.** A offers the strongest information integrity; the source order cannot be selected before AM evidence.

**Evidence / closure requirements:** Examples of conflicting regional records, source update semantics and field-level usage rights.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### D03 — How should barcode identity relate to regional variants and formulations?

**Status:** AM + team · **Trace:** A5; D3; SCN03

**Approved constraint / boundary:** Consumers can report label mismatch; private corrections are versioned and never automatically overwrite shared records.

**Option A — Barcode lookup points to a candidate variant and versioned formulation.** Allows uncertainty, regional variants and later correction without treating a barcode as infallible.

**Option B — One mutable product record per barcode.** Simple lookup, but overwrites can change the meaning of historical scans and ratings.

| Criterion | A | B |
| --- | --- | --- |
| Approved constraints | Fits | Conditional |
| No-extra-budget fit | Conditional | Conditional |
| External rights | Verify | No new external rights |
| Security / privacy | Strong | Mixed |
| Product / UX value | Strong | Strong |
| Delivery feasibility | Mixed | Strong |
| Evidence integrity | Strong | Risk |
| Maintainability | Strong | Weak |

**Proposed best fit: A.** A best matches version-pinned history. Exact identifiers and matching fields remain dependent on source models.

**Evidence / closure requirements:** AM data contracts and examples of barcode reuse, regional packaging and formulation changes; define unresolved-match behavior.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### D04 — What canonical structure should store ingredients and nutrition?

**Status:** AM + team · **Trace:** A1; A5; BR01

**Approved constraint / boundary:** Final scientific fields, units and source-specific schema mappings are deferred to AM and the team.

**Option A — Preserve raw source data plus normalized, versioned canonical fields.** Supports validation and future adapters without losing original wording; normalization needs explicit rules.

**Option B — Store provider payloads and interpret them on every read.** Fast initial ingestion, but couples runtime behavior to external schemas and repeated interpretation.

**Option C — Store normalized fields only.** Easier querying, but discards useful provenance and makes mapping errors harder to investigate.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Fits | Fits |
| No-extra-budget fit | Conditional | Conditional | Conditional |
| External rights | Verify | Verify | Verify |
| Security / privacy | Strong | Mixed | Mixed |
| Product / UX value | Strong | Mixed | Strong |
| Delivery feasibility | Mixed | Mixed | Mixed |
| Evidence integrity | Strong | Risk | Mixed |
| Maintainability | Strong | Weak | Weak |

**Proposed best fit: A.** A is a proposed storage pattern, not approval of an ingredient, nutrition or evidence schema.

**Evidence / closure requirements:** AM payloads, units/serving rules, source licenses and team data dictionary including missing/unknown states.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### D05 — How are ingredient names, synonyms and languages normalized?

**Status:** AM + team · **Trace:** A3; C2; SCN03

**Approved constraint / boundary:** Personal matching and evidence lookup need traceable mappings; label text must remain available where permitted.

**Option A — Reviewed alias dictionary with explicit uncertain matches.** Deterministic mappings are inspectable; new synonyms require curation or review.

**Option B — Model-assisted alias proposals with reviewed publication.** Scales suggestions, but model output cannot silently establish chemical or allergen equivalence.

**Option C — Exact text matching only.** Simple baseline, but misses spelling variants, INCI names and translations.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Conditional | Fits |
| No-extra-budget fit | Conditional | Conditional | Conditional |
| External rights | Verify | Verify | No new external rights |
| Security / privacy | Strong | Mixed | Mixed |
| Product / UX value | Strong | Strong | Strong |
| Delivery feasibility | Mixed | Unknown | Strong |
| Evidence integrity | Strong | Mixed | Weak |
| Maintainability | Strong | Strong | Mixed |

**Proposed best fit: A.** A is the clearest baseline; B can assist curation after validation without bypassing review.

**Evidence / closure requirements:** Licensed dictionaries, multilingual test labels and false-positive/false-negative examples for high-importance ingredients.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### D06 — How is the same-use comparison taxonomy defined?

**Status:** AM + team · **Trace:** A6; D1; DISC02

**Approved constraint / boundary:** Only products in the same functional group may be compared; shampoo versus shampoo is the approved example.

**Option A — Reviewed category tree with explicit comparable-group IDs.** Enables explainable membership and rejects superficially related but functionally different items.

**Option B — Provider categories mapped directly to comparable groups.** Less curation, but inconsistent categories can permit invalid comparisons.

**Option C — Embedding similarity proposes groups for staff approval.** Can help discovery, but needs labeled validation and must not decide eligibility alone.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Conditional | Conditional |
| No-extra-budget fit | Conditional | Conditional | Conditional |
| External rights | Verify | Verify | Verify |
| Security / privacy | Strong | Mixed | Mixed |
| Product / UX value | Strong | Strong | Mixed |
| Delivery feasibility | Mixed | Unknown | Risk |
| Evidence integrity | Strong | Mixed | Mixed |
| Maintainability | Strong | Mixed | Strong |

**Proposed best fit: A.** A best preserves the approved comparison rule; API categories can be inputs to reviewed mappings.

**Evidence / closure requirements:** AM taxonomy samples; team examples of accepted and rejected pairs in both core product groups.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### D07 — Where and with which eligible tools should barcode/OCR processing run?

**Status:** AM + team; Flutter TBD · **Trace:** B1; SCN01; BR08

**Approved constraint / boundary:** Barcode and direct label reading belong to one scan feature. Provider, model and Flutter library choices are not locked.

**Option A — On-device capture/barcode, server-side open-source OCR.** Centralizes extraction updates but consumes server capacity and uploads images.

**Option B — On-device open-source barcode and OCR.** Reduces server load and image transfers, but model size, device variability and plugin rights need proof.

**Option C — Hybrid local extraction with bounded server fallback.** Can improve resilience but adds two engines, consistency rules and more integration tests.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Conditional | Conditional | Conditional |
| No-extra-budget fit | Conditional | Conditional | Conditional |
| External rights | Verify | Verify | Verify |
| Security / privacy | Mixed | Strong | Strong |
| Product / UX value | Strong | Strong | Mixed |
| Delivery feasibility | Unknown | Unknown | Risk |
| Evidence integrity | Mixed | Mixed | Mixed |
| Maintainability | Strong | Mixed | Strong |

**Proposed best fit: A.** A is a provisional architectural fit for queued processing; choose only after rights, accuracy and capacity comparisons.

**Evidence / closure requirements:** AM candidate engines/model rights, representative-label accuracy, hardware benchmarks and compatible mobile packages.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### D08 — What triggers user confirmation of extracted label text?

**Status:** AM + team; Flutter TBD · **Trace:** B1; B3; SCN02–03

**Approved constraint / boundary:** Uncertain extraction must not silently become authoritative facts; immediate partial success remains available.

**Option A — Confirm ambiguous or high-importance fields and show extracted text.** Targets user effort where errors matter, conditional on reliable uncertainty signals.

**Option B — Require confirmation of every extracted label.** Most explicit, but increases friction even for clear images.

**Option C — Auto-accept above a validated confidence threshold.** Faster when calibrated, but raw OCR confidence may miss high-impact recognition errors.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Fits | Conditional |
| No-extra-budget fit | Conditional | Fits | Conditional |
| External rights | Verify | No new external rights | Verify |
| Security / privacy | Strong | Strong | Mixed |
| Product / UX value | Strong | Mixed | Strong |
| Delivery feasibility | Mixed | Mixed | Unknown |
| Evidence integrity | Strong | Strong | Mixed |
| Maintainability | Strong | Mixed | Mixed |

**Proposed best fit: A.** A balances effort and integrity; the uncertainty threshold and high-importance field rules require evidence.

**Evidence / closure requirements:** OCR calibration, ingredient error severity examples and usability tests; record what the user actually confirmed.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### D09 — How should two photos of the same product be associated?

**Status:** Team; Flutter TBD · **Trace:** B2; QUE01

**Approved constraint / boundary:** One accepted photo creates one parent scan with up to two items; the device queue holds two photos, not three. Cross-photo association is unapproved.

**Option A — Separate photo operations with explicit later same-product linking.** Preserves existing operation boundaries; user may repeat identity confirmation.

**Option B — Explicit front/back capture group with independently accepted photo operations.** Improves label completeness but needs a defined group workflow, ownership and partial acceptance rules.

**Option C — Infer matching photos automatically and ask for confirmation.** Can reduce taps, but ambiguous packaging risks joining different products.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Conditional | Conditional |
| No-extra-budget fit | Fits | Conditional | Conditional |
| External rights | No new external rights | No new external rights | Verify |
| Security / privacy | Strong | Strong | Mixed |
| Product / UX value | Strong | Strong | Mixed |
| Delivery feasibility | Strong | Mixed | Risk |
| Evidence integrity | Mixed | Strong | Mixed |
| Maintainability | Strong | Strong | Mixed |

**Proposed best fit: A.** A is the smallest change to approved semantics. B is attractive only if the team explicitly specifies the additional grouping contract.

**Evidence / closure requirements:** Team chooses whether multi-photo product assembly is in scope; define association, two-slot accounting and partial failure examples.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### D10 — What happens when a photo contains more than two candidate products?

**Status:** Team; Flutter TBD · **Trace:** B6; SCN02

**Approved constraint / boundary:** Only two product captures per photo may enter processing; labels must not mix.

**Option A — Ask the user to choose or crop at most two regions.** Makes the limit explicit and preserves control over which items are processed.

**Option B — Require a retake containing at most two products.** Simple processing boundary, but can frustrate users with usable photos.

**Option C — Suggest two regions and require confirmation.** Saves selection effort when detection works; still needs correction and evaluation.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Fits | Conditional |
| No-extra-budget fit | Conditional | Fits | Conditional |
| External rights | Verify | No new external rights | Verify |
| Security / privacy | Strong | Strong | Strong |
| Product / UX value | Strong | Mixed | Mixed |
| Delivery feasibility | Mixed | Strong | Unknown |
| Evidence integrity | Strong | Strong | Mixed |
| Maintainability | Strong | Mixed | Strong |

**Proposed best fit: A.** A best balances control and scope. Detection proposals must never silently drop the intended item.

**Evidence / closure requirements:** Mobile interaction prototype, region separation accuracy and examples of unreadable/overlapping labels.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### D11 — How are external-source quotas and outages handled?

**Status:** AM + team · **Trace:** B4; F3; NFR03–05

**Approved constraint / boundary:** Provider failure is not “product not found”; durable jobs and bounded retries are approved.

**Option A — Per-source budgets, circuit states and permitted cached/curated fallback.** Contains failures and makes unavailable or stale facts explicit.

**Option B — Stop affected lookups until the source recovers.** Simpler and truthful, but reduces usability during outages.

**Option C — Cascade to other eligible sources under one bounded attempt budget.** May improve coverage, but adds conflicts, rights checks and shared quota accounting.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Fits | Conditional |
| No-extra-budget fit | Conditional | Fits | Conditional |
| External rights | Verify | No new external rights | Verify |
| Security / privacy | Strong | Strong | Strong |
| Product / UX value | Strong | Mixed | Mixed |
| Delivery feasibility | Mixed | Strong | Unknown |
| Evidence integrity | Strong | Strong | Mixed |
| Maintainability | Strong | Strong | Strong |

**Proposed best fit: A.** A is the best baseline; C may supplement it only where contracts and precedence rules support it.

**Evidence / closure requirements:** AM quota/reset semantics, retry guidance, service terms and allowed cache/storage duration; failure injection results later.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### D12 — How does a private provisional product become a canonical catalogue product?

**Status:** AM + team · **Trace:** A2; A5; D3; D05

**Approved constraint / boundary:** Private provisional items can be assessed with uncertainty and receive private activity/feedback. Shared publication requires review.

**Option A — Reviewed identity link preserving original private revisions.** Retains history and allows an explicit canonical relationship without rewriting the original observation.

**Option B — Create a new canonical record and leave private records unlinked.** Safest simple isolation, but duplicates persist and history may be confusing.

**Option C — Suggest links automatically for staff review.** Improves matching throughput but requires similarity validation and a reversible resolution workflow.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Fits | Conditional |
| No-extra-budget fit | Conditional | Fits | Conditional |
| External rights | Verify | No new external rights | Verify |
| Security / privacy | Strong | Strong | Mixed |
| Product / UX value | Strong | Mixed | Mixed |
| Delivery feasibility | Mixed | Strong | Unknown |
| Evidence integrity | Strong | Strong | Mixed |
| Maintainability | Strong | Mixed | Strong |

**Proposed best fit: A.** A matches versioned provenance; feedback collisions need the separate F04 policy before any merge.

**Evidence / closure requirements:** AM matching identifiers; team approval criteria, rejected-match behavior and a worked provisional-to-canonical example.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

## Science, scores and personalization

### S01 — What depth of scientific evidence is required for an ingredient claim?

**Status:** Express team hold + research · **Trace:** A1; G1; BR01

**Approved constraint / boundary:** The depth of scientific evidence is expressly TBD for the meeting; references are required and claims must reflect uncertainty.

**Option A — Reviewed authoritative assessments with source-linked summaries.** A tractable baseline with clear authority and applicability checks; it is not a systematic review.

**Option B — Claim dossier combining authoritative assessments and selected primary studies.** More nuance on exposure and conflicts, but requires stronger reviewer expertise and maintenance.

**Option C — Full systematic review per claim.** Strong methodological ambition, but substantially exceeds an ordinary application curation workload.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Fits | Conditional |
| No-extra-budget fit | Conditional | Conditional | Conditional |
| External rights | Verify | Verify | Verify |
| Security / privacy | Strong | Strong | Strong |
| Product / UX value | Strong | Strong | Mixed |
| Delivery feasibility | Mixed | Risk | Risk |
| Evidence integrity | Strong | Strong | Strong |
| Maintainability | Strong | Strong | Mixed |

**Proposed best fit: A.** A appears the best demonstration fit; the team must explicitly choose the evidence depth and permitted claim language.

**Evidence / closure requirements:** AM accessible/licensed sources; team/advisor review capacity and an example claim with limitations, date and exposure context.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### S02 — What competence and checklist are needed for scientific approval?

**Status:** Team + scientific research · **Trace:** F1; D40; ADM06

**Approved constraint / boundary:** Contributor and independent Reviewer roles, exact-revision approval and no self-approval are already locked.

**Option A — Documented reviewer checklist with escalation for specialist claims.** Adds consistent review without inventing a professional credential the team does not hold.

**Option B — Require an external qualified specialist for every scientific publication.** Stronger expertise when available, but access and no-extra-budget feasibility are unverified.

**Option C — Permit only low-interpretation source summaries until specialist review exists.** Conservative interim publication scope, with fewer original conclusions.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Conditional | Fits |
| No-extra-budget fit | Fits | Conditional | Fits |
| External rights | No new external rights | Verify | No new external rights |
| Security / privacy | Strong | Strong | Strong |
| Product / UX value | Strong | Strong | Strong |
| Delivery feasibility | Mixed | Unknown | Strong |
| Evidence integrity | Strong | Strong | Strong |
| Maintainability | Strong | Strong | Mixed |

**Proposed best fit: A.** A plus the claim limits chosen in S01 is a plausible baseline; unresolved specialist claims should not be published as settled conclusions.

**Evidence / closure requirements:** Team defines competence, source checks, escalation cases and who can actually perform the review; no assumed medical endorsement.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### S03 — Which numeric scale should express the overall general score?

**Status:** AM + team · **Trace:** A1; D06; BR01

**Approved constraint / boundary:** A numerical overall score is approved, separate from personal compatibility and user ratings; its scale and formula are not approved.

**Option A — 0–100 with broad interpretive bands.** Familiar and allows detail, but can imply unsupported precision without clear uncertainty.

**Option B — 0–10 with broad interpretive bands.** Compact mobile display and less granularity, but still needs a defensible formula.

**Option C — 1–5 general-score levels with explicit labels.** Simple, but easily confused with the separate 1–5 consumer rating unless visually distinct.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Fits | Fits |
| No-extra-budget fit | Fits | Fits | Fits |
| External rights | No new external rights | No new external rights | No new external rights |
| Security / privacy | Mixed | Strong | Mixed |
| Product / UX value | Strong | Strong | Mixed |
| Delivery feasibility | Mixed | Mixed | Strong |
| Evidence integrity | Mixed | Mixed | Strong |
| Maintainability | Strong | Strong | Mixed |

**Proposed best fit: B.** B is the provisional mobile fit because it limits apparent precision; all scales remain conditional on S04–S06.

**Evidence / closure requirements:** Team comprehension tests; AM evidence and sensitivity analysis; define whether “higher” means more favorable and what it never claims.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### S04 — How should general scoring differ between food and hygiene products?

**Status:** AM + team · **Trace:** A1; A6; D06

**Approved constraint / boundary:** Nutrition applies when relevant; the same score must not imply identical measurement across unlike categories.

**Option A — Category-specific rules on one documented display scale.** Supports appropriate food and hygiene criteria while retaining a familiar interface.

**Option B — Separate scoring systems and scales per broad product family.** Makes methodological differences clearer, but cross-category interpretation is harder.

**Option C — One universal ingredient penalty formula.** Easy to describe, but ignores exposure, category and nutrition differences unless justified by evidence.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Fits | Conditional |
| No-extra-budget fit | Conditional | Conditional | Conditional |
| External rights | Verify | Verify | Verify |
| Security / privacy | Strong | Strong | Mixed |
| Product / UX value | Strong | Strong | Strong |
| Delivery feasibility | Mixed | Mixed | Risk |
| Evidence integrity | Strong | Strong | Risk |
| Maintainability | Strong | Mixed | Weak |

**Proposed best fit: A.** A best supports same-group comparison, provided category formulas and limitations are published and versioned.

**Evidence / closure requirements:** AM sources for nutrition and nonfood assessment; team worked examples and sensitivity checks. No weights are preselected.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### S05 — How is nutrition combined with food ingredient findings?

**Status:** AM + team · **Trace:** A1; S04; BR01

**Approved constraint / boundary:** Nutrition facts and ingredient findings are distinct inputs; their contribution to a general score is not yet settled.

**Option A — Separate subcomponents with a documented combined rule.** Makes conflicts between favorable nutrition and concerning ingredients visible.

**Option B — Nutrition score as the base, with justified ingredient modifiers.** Can align with a validated nutrition framework, but modifier evidence is essential.

**Option C — Ingredient-based overall score with nutrition shown separately.** Simpler separation, but may misrepresent food suitability if nutritional quality is ignored.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Conditional | Conditional |
| No-extra-budget fit | Conditional | Conditional | Conditional |
| External rights | Verify | Verify | Verify |
| Security / privacy | Strong | Mixed | Mixed |
| Product / UX value | Strong | Strong | Strong |
| Delivery feasibility | Mixed | Unknown | Mixed |
| Evidence integrity | Strong | Mixed | Risk |
| Maintainability | Strong | Mixed | Mixed |

**Proposed best fit: A.** A offers the clearest explanation; exact frameworks, weights and eligibility remain held for research.

**Evidence / closure requirements:** AM framework rights, applicability and raw fields; team examples of contradictory components and missing nutrition.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### S06 — When is there enough data to issue a numeric assessment?

**Status:** AM + team · **Trace:** A2; SCN03; NFR10

**Approved constraint / boundary:** Unknown or unsupported evidence must not become a reassuring score. Private provisional products remain usable with clear uncertainty.

**Option A — Completeness and confidence gate; abstain from the number below it.** Gives an honest result with known facts and missing-data explanation.

**Option B — Issue a qualified score range when bounds are defensible.** More informative in some cases, but requires a validated uncertainty method.

**Option C — Always compute a number from available fields.** Maximizes apparent coverage but risks rewarding missing ingredients or nutrition.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Conditional | Conditional |
| No-extra-budget fit | Conditional | Conditional | Conditional |
| External rights | Verify | Verify | No new external rights |
| Security / privacy | Strong | Strong | Mixed |
| Product / UX value | Strong | Strong | Strong |
| Delivery feasibility | Mixed | Unknown | Risk |
| Evidence integrity | Strong | Risk | Risk |
| Maintainability | Strong | Mixed | Weak |

**Proposed best fit: A.** A is the strongest fit. The actual required fields and thresholds must be demonstrated rather than guessed.

**Evidence / closure requirements:** AM missingness patterns; team scoring coverage tests, adversarial incomplete labels and a documented abstention rule.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### S07 — How are hazard, exposure and personal high-importance findings described?

**Status:** AM + team · **Trace:** A1; A6; D35

**Approved constraint / boundary:** High-importance findings are prominent; the application is not a diagnostic or prescription product.

**Option A — Separate ingredient hazard evidence, known exposure facts and personal conflict flags.** Avoids turning a hazard classification into a quantified individual disease prediction.

**Option B — Use short risk labels with expandable context.** More concise, but labels require rigorous wording and may lose important conditions.

**Option C — Exclude claims requiring unavailable dose/concentration data.** Conservative scope, though some useful contextual information will be omitted.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Conditional | Fits |
| No-extra-budget fit | Conditional | Conditional | Fits |
| External rights | Verify | Verify | No new external rights |
| Security / privacy | Strong | Mixed | Strong |
| Product / UX value | Strong | Strong | Strong |
| Delivery feasibility | Mixed | Mixed | Strong |
| Evidence integrity | Strong | Mixed | Strong |
| Maintainability | Strong | Mixed | Mixed |

**Proposed best fit: A.** A is the preferred communication structure; C should constrain claims where exposure-dependent interpretation cannot be supported.

**Evidence / closure requirements:** AM source applicability, concentration/exposure availability and scientific reviewer wording; obtain primary authority references before finalizing.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### S08 — Which preferences are hard restrictions versus soft ranking preferences?

**Status:** Team + research · **Trace:** A4; C2; ONB05; PRF01

**Approved constraint / boundary:** Imports must not silently weaken constraints. AND merge behavior and explicit allergy conflict resolution are approved.

**Option A — Typed fields: allergy, hard restriction, soft preference and explicit answer state.** Makes eligibility and ranking distinct and allows different conflict rules per field.

**Option B — Treat every selected preference as a hard constraint.** Simple conservative filtering, but can eliminate all recommendations for low-stakes tastes.

**Option C — Allow per-preference hard/soft selection with a guided default.** Flexible, but increases onboarding complexity and must not let allergies become casual soft preferences.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Fits | Conditional |
| No-extra-budget fit | Fits | Fits | Conditional |
| External rights | No new external rights | No new external rights | No new external rights |
| Security / privacy | Strong | Strong | Mixed |
| Product / UX value | Strong | Mixed | Strong |
| Delivery feasibility | Mixed | Strong | Mixed |
| Evidence integrity | Strong | Strong | Mixed |
| Maintainability | Strong | Mixed | Mixed |

**Proposed best fit: A.** A best fits strict quick onboarding and transparent matching; the exact field dictionary still needs team approval.

**Evidence / closure requirements:** Team preference list, contradiction examples and explicit AND truth tables for import/edit operations.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### S09 — What recommendations are permitted while allergy information is unanswered?

**Status:** Team + research · **Trace:** A3; ONB02; DISC06

**Approved constraint / boundary:** Unanswered is different from none declared and cannot display as confirmed compatible. Conflict resolution can explicitly leave a field unanswered.

**Option A — Permit discovery with “compatibility unknown” and no allergy-clearance claim.** Keeps the application useful while avoiding false assurance.

**Option B — Suppress personalized alternatives until allergy status is declared.** Simpler safety boundary, but adds a substantial usability gate beyond onboarding completion.

**Option C — Allow only unpersonalized category browsing until declared.** Middle path; still needs clear labeling and a definition of unpersonalized.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Conditional | Fits |
| No-extra-budget fit | Fits | Conditional | Fits |
| External rights | No new external rights | No new external rights | No new external rights |
| Security / privacy | Strong | Strong | Strong |
| Product / UX value | Strong | Mixed | Strong |
| Delivery feasibility | Mixed | Strong | Strong |
| Evidence integrity | Strong | Strong | Strong |
| Maintainability | Strong | Mixed | Mixed |

**Proposed best fit: A.** A is the best UX fit if evidence/wording supports it; B would add a new access restriction and requires explicit approval.

**Evidence / closure requirements:** Team examples for unanswered, none declared and known allergy; scientific review of compatibility language and hard-filter behavior.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### S10 — When may a comparison name a preferable product?

**Status:** AM + team · **Trace:** A6; D1; DISC01–04

**Approved constraint / boundary:** Compare only the same group, keep general score and compatibility separate, and do not force a winner when facts are insufficient.

**Option A — Explain multiple dimensions; highlight a preference only when comparable data supports it.** Shows tradeoffs and personal conflicts without hiding uncertainty.

**Option B — Use a lexicographic rule: personal exclusions first, then eligible general score.** Predictable, but requires clear treatment of unknowns and tied/conflicting evidence.

**Option C — Never name a winner; show facts and differences only.** Most cautious, but weakens the approved intent to suggest more suitable alternatives.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Conditional | Fits |
| No-extra-budget fit | Conditional | Conditional | Conditional |
| External rights | Verify | No new external rights | No new external rights |
| Security / privacy | Strong | Strong | Mixed |
| Product / UX value | Strong | Strong | Strong |
| Delivery feasibility | Mixed | Mixed | Strong |
| Evidence integrity | Strong | Mixed | Strong |
| Maintainability | Strong | Strong | Mixed |

**Proposed best fit: A.** A provides the best balance. Any rule for prominence, ties and unknown values remains conditional on the scoring design.

**Evidence / closure requirements:** Team comparison fixtures: lower general score but compatible, higher score with allergy conflict, missing data and different formulations.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### S11 — How are scientific rule updates and urgent claim withdrawals exposed to users?

**Status:** AM + team · **Trace:** D2; ADM06–07; NFR10

**Approved constraint / boundary:** Publication is versioned and reviewed; historical results are retained and never silently rewritten.

**Option A — Withdraw current eligibility, retain labeled history and offer explicit reassessment.** Separates historical evidence from current recommendations and preserves auditability.

**Option B — Immediately hide affected historical assessments pending review.** Conservative exposure control but weakens useful history and requires an explicit exceptional policy.

| Criterion | A | B |
| --- | --- | --- |
| Approved constraints | Fits | Conditional |
| No-extra-budget fit | Conditional | Conditional |
| External rights | Verify | No new external rights |
| Security / privacy | Strong | Mixed |
| Product / UX value | Strong | Strong |
| Delivery feasibility | Mixed | Mixed |
| Evidence integrity | Strong | Mixed |
| Maintainability | Strong | Strong |

**Proposed best fit: A.** A best matches historical snapshots. The team must define what severity, if any, warrants exceptional user notification or concealment.

**Evidence / closure requirements:** Scientific change scenarios, withdrawal authority/checklist, affected-result lookup and user communication policy; no automatic reprocessing assumed.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

## Privacy, legal policy and analytics

### P01 — Which countries and age group are allowed for the initial release?

**Status:** Team + jurisdiction research · **Trace:** G1; D14

**Approved constraint / boundary:** Lebanon and the Middle East are the intended market. Access for ages 16–17 was asked about, not legally settled.

**Option A — Select an explicit initial country list and evaluate age rules for each.** Keeps the regional aim while making eligibility and notices concrete; legal research is still required.

**Option B — Adult-only pilot in a narrower initial country set.** Reduces some minor-specific design questions, but does not remove privacy obligations.

**Option C — Allow 16+ throughout the region immediately.** Simplifies a single age gate but assumes rules and permissions that have not been established.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Conditional | Conditional | Conditional |
| No-extra-budget fit | Conditional | Conditional | Conditional |
| External rights | Verify | Verify | Unknown |
| Security / privacy | Strong | Mixed | Risk |
| Product / UX value | Strong | Strong | Strong |
| Delivery feasibility | Unknown | Unknown | Risk |
| Evidence integrity | Mixed | Mixed | Risk |
| Maintainability | Strong | Strong | Weak |

**Proposed best fit: A.** A best preserves the market goal. It is a research decision, not advice that 16+ access is currently lawful.

**Evidence / closure requirements:** Country-by-country applicability, age/guardian requirements, data categories and advisor/legal review as available; no blanket GDPR assumption.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### P02 — What geographic information is collected for analytics?

**Status:** Team + privacy research · **Trace:** F2; BR04; NFR02

**Approved constraint / boundary:** The goal is aggregate analysis without staff viewing direct personal information or exact addresses.

**Option A — Optional coarse user-selected region, stored separately from direct identifiers.** Supports regional adoption analysis with less precision and clearer user control.

**Option B — Country only.** Simplest and less identifying, but may be too coarse for local market questions.

**Option C — Derive approximate area from network metadata.** Reduces form input but introduces accuracy, transparency and processing questions.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Fits | Conditional |
| No-extra-budget fit | Fits | Fits | Conditional |
| External rights | No new external rights | No new external rights | Verify |
| Security / privacy | Strong | Strong | Mixed |
| Product / UX value | Strong | Strong | Strong |
| Delivery feasibility | Mixed | Strong | Unknown |
| Evidence integrity | Strong | Strong | Mixed |
| Maintainability | Strong | Mixed | Mixed |

**Proposed best fit: A.** A is a useful proposal if the team can justify the field; do not collect exact location merely to aggregate later.

**Evidence / closure requirements:** Team analytic questions and smallest necessary geography; privacy review of collection, linkage and reporting.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### P03 — Should acquisition-source questions be part of onboarding?

**Status:** Team · **Trace:** F2; ONB02

**Approved constraint / boundary:** Onboarding must remain strict and quick, with explicit unanswered versus none states where applicable.

**Option A — Optional short source list after essential onboarding.** Captures marketing insight without blocking core access or inventing a mandatory sensitive field.

**Option B — Optional question in profile settings only.** Lowest initial friction, but likely lower response coverage.

**Option C — Mandatory source question in onboarding.** Higher response count, but slower setup and potentially low-quality forced answers.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Fits | Conditional |
| No-extra-budget fit | Fits | Fits | Conditional |
| External rights | No new external rights | No new external rights | No new external rights |
| Security / privacy | Strong | Strong | Mixed |
| Product / UX value | Strong | Strong | Mixed |
| Delivery feasibility | Strong | Strong | Strong |
| Evidence integrity | Strong | Strong | Strong |
| Maintainability | Strong | Mixed | Mixed |

**Proposed best fit: A.** A best balances the original analytics goal and quick onboarding; field purpose and retention remain P05 decisions.

**Evidence / closure requirements:** Team approved answer categories, skip state and reason for collection; do not infer a source from unrelated private activity.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### P04 — Which legal and disclosure documents are required for demo and public launch?

**Status:** Team + jurisdiction research · **Trace:** G1; BR08–09

**Approved constraint / boundary:** Terms of service/use and legal framework are requested. Drafts cannot establish compliance by themselves.

**Option A — Document inventory and jurisdiction-reviewed drafts before public launch.** Separate service terms, privacy notice, assessment limits, acceptable use, rights/processor records and third-party notices as needed.

**Option B — One combined terms-and-privacy draft for the private demonstration.** May suffice as a clearly labeled draft artifact, but cannot be treated as a complete public-launch package.

| Criterion | A | B |
| --- | --- | --- |
| Approved constraints | Conditional | Conditional |
| No-extra-budget fit | Conditional | Conditional |
| External rights | Verify | Verify |
| Security / privacy | Strong | Mixed |
| Product / UX value | Strong | Mixed |
| Delivery feasibility | Unknown | Unknown |
| Evidence integrity | Mixed | Mixed |
| Maintainability | Strong | Mixed |

**Proposed best fit: A.** A best supports later commercialization; determine which documents can be combined only after applicability review.

**Evidence / closure requirements:** Country/age decisions, actual processors and data flows, institutional demo rules, license obligations and legal review availability.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### P05 — How should retention periods be defined across data classes?

**Status:** Express team hold + research · **Trace:** C4; G1; D23; NFR02

**Approved constraint / boundary:** Server retention is expressly deferred. The existing 24-hour local unaccepted-photo limit remains approved and separate.

**Option A — Purpose-based retention schedule for each data class and backup copy.** Allows different rules for images, activity, chat, guests, evidence, security journals and backups.

**Option B — One short default with documented justified exceptions.** Simpler initial rule, but exceptions and legal/security needs still require individual review.

**Option C — Keep everything until the user deletes it.** Convenient history, but leaves indefinite guest, image and operational retention without a demonstrated need.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Fits | Conditional |
| No-extra-budget fit | Fits | Fits | Conditional |
| External rights | No new external rights | No new external rights | No new external rights |
| Security / privacy | Strong | Strong | Risk |
| Product / UX value | Strong | Mixed | Strong |
| Delivery feasibility | Mixed | Mixed | Mixed |
| Evidence integrity | Strong | Mixed | Risk |
| Maintainability | Strong | Strong | Weak |

**Proposed best fit: A.** A is the best policy design. No numeric period is selected by this pack.

**Evidence / closure requirements:** Team/GDPR and local-law research, user purposes, deletion feasibility and recovery dependencies; fill an explicit period/action per data class.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### P06 — What does account deletion do to history, public content and derived data?

**Status:** Team + privacy research · **Trace:** G1; C4; NFR02; NFR06

**Approved constraint / boundary:** Deletion policy is not locked; immutable security evidence and backup restoration need an explicit reconciliation policy.

**Option A — Data-class deletion plan with minimized exceptions and restore suppression.** Specifies live data removal, public content handling, derived features, backups and any justified security records.

**Option B — Account closure first, deletion as a separate reviewed workflow.** Can clarify irreversible steps but risks making deletion unnecessarily difficult if not carefully designed.

| Criterion | A | B |
| --- | --- | --- |
| Approved constraints | Conditional | Conditional |
| No-extra-budget fit | Conditional | Conditional |
| External rights | No new external rights | No new external rights |
| Security / privacy | Strong | Mixed |
| Product / UX value | Strong | Mixed |
| Delivery feasibility | Mixed | Mixed |
| Evidence integrity | Strong | Strong |
| Maintainability | Strong | Mixed |

**Proposed best fit: A.** A best supports a complete design; legal exceptions, timings and training implications must be decided, not assumed.

**Evidence / closure requirements:** Data inventory, obligations, downstream copies and ability to prevent deleted identities/content reappearing after restore.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### P07 — What should a user data export contain?

**Status:** Team + research · **Trace:** G1; NFR02

**Approved constraint / boundary:** Exports must not reveal another user’s data, secrets, internal security details or unlicensed source material.

**Option A — Structured personal-data export plus a readable manifest.** Useful for portability and checking completeness; needs provenance and third-party-rights exclusions.

**Option B — Readable report only.** Easier to understand, but less useful for machine-readable reuse.

**Option C — Structured data only.** Simpler automation, but harder for users to interpret and verify.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Conditional | Conditional | Conditional |
| No-extra-budget fit | Conditional | Conditional | Conditional |
| External rights | Verify | Verify | Verify |
| Security / privacy | Strong | Strong | Strong |
| Product / UX value | Strong | Strong | Mixed |
| Delivery feasibility | Mixed | Strong | Strong |
| Evidence integrity | Strong | Mixed | Mixed |
| Maintainability | Strong | Mixed | Strong |

**Proposed best fit: A.** A is the best product fit once scope and rights are reviewed; no export retention or download TTL is invented.

**Evidence / closure requirements:** Applicable rights, data dictionary, authentication/fresh-proof requirements and allowed export fields/file delivery policy.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### P08 — How will the deferred ML training opt-out policy be kept separate from engineering capability?

**Status:** Express policy hold · **Trace:** G1; G3; BR06

**Approved constraint / boundary:** The user explicitly deferred opt-in/opt-out evaluation and requested a feature flag now. Chat usage is not blanket permission to train models.

**Option A — Build eligibility/provenance flags; defer real-user training policy and use approved evaluation data meanwhile.** Preserves the later policy choice while avoiding irreversible assumptions about training rights.

**Option B — Build the same flags but leave all training execution disabled until the policy meeting.** Most conservative operational gate, but can delay training unless a separate permitted evaluation dataset is approved.

| Criterion | A | B |
| --- | --- | --- |
| Approved constraints | Fits | Fits |
| No-extra-budget fit | Conditional | Conditional |
| External rights | Verify | Verify |
| Security / privacy | Strong | Strong |
| Product / UX value | Strong | Strong |
| Delivery feasibility | Mixed | Strong |
| Evidence integrity | Strong | Strong |
| Maintainability | Strong | Mixed |

**Proposed best fit: A.** A best preserves the mandatory ML demonstration and the requested policy deferral. Neither option silently approves training on user data.

**Evidence / closure requirements:** Later team privacy decision, dataset/model rights and lawful/transparent training use; explicitly distinguish inference, feedback storage and training.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### P09 — What aggregate analytics may staff view?

**Status:** Team + privacy research · **Trace:** F2; D30; BR04

**Approved constraint / boundary:** Staff should not browse personal consumer profiles or histories. Small aggregates and identifiers can still disclose people.

**Option A — Allowlisted aggregate queries with coarse groups, minimum cohort and suppression rules.** Supports adoption/usage analysis while limiting direct drill-down; thresholds need privacy testing.

**Option B — Static aggregate reports produced through a restricted operator process.** Smaller interactive exposure but less convenient for regular analysis.

**Option C — Pseudonymous row-level dashboards.** More flexible, but pseudonyms do not meet a promise of staff never viewing individual activity.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Fits | Conflicts |
| No-extra-budget fit | Fits | Fits | Conditional |
| External rights | No new external rights | No new external rights | No new external rights |
| Security / privacy | Strong | Strong | Risk |
| Product / UX value | Strong | Strong | Strong |
| Delivery feasibility | Mixed | Strong | Mixed |
| Evidence integrity | Strong | Strong | Risk |
| Maintainability | Strong | Mixed | Weak |

**Proposed best fit: A.** A is the strongest product fit subject to disclosure testing. Call usage metrics “adoption”; market share requires a valid external denominator.

**Evidence / closure requirements:** Team query catalogue, aggregate-analytics permission assignment, reidentification tests and any licensed market-size denominator.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### P10 — What personal context may leave the server for an external AI or data service?

**Status:** AM + team · **Trace:** G1; D5; ASK03; NFR02

**Approved constraint / boundary:** The chatbot automatically uses authorized context, but provider selection, legal disclosures and outbound data are still deferred.

**Option A — Per-adapter minimized allowlist with pseudonyms and no unnecessary identity.** Retains useful context while making outbound fields, purpose and provider retention explicit.

**Option B — No external personal context; server-local inference only.** Stronger locality boundary, but model performance and affordable server capacity are unverified.

**Option C — Full authorized history sent on demand.** Simple context assembly but excessive disclosure and context growth can undermine privacy and budget.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Conditional | Conditional | Conditional |
| No-extra-budget fit | Conditional | Conditional | Conditional |
| External rights | Verify | Verify | Verify |
| Security / privacy | Strong | Strong | Risk |
| Product / UX value | Strong | Strong | Mixed |
| Delivery feasibility | Unknown | Unknown | Risk |
| Evidence integrity | Mixed | Mixed | Risk |
| Maintainability | Strong | Mixed | Weak |

**Proposed best fit: A.** A is conditional on an eligible service and policy; B may be required if no such service fits the constraints.

**Evidence / closure requirements:** AM provider contracts, retention/training terms, data location and budget; team field-level outbound policy and notice review.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### P11 — What is the distinction between account-level data access and staff analytics permissions?

**Status:** Team · **Trace:** F1; F2; D30; ADM03–04

**Approved constraint / boundary:** Contributor, Reviewer and Administrator role bundles are approved. Aggregate analytics was an earlier separate permission and has no settled bundle assignment.

**Option A — Separate aggregate-analytics permission assignable without private-data access.** Preserves least privilege and avoids giving administrators implicit consumer history access.

**Option B — Explicitly add allowlisted aggregate analytics to Administrator.** Simpler role administration, but concentrates content/staff administration and analytics power.

| Criterion | A | B |
| --- | --- | --- |
| Approved constraints | Fits | Conditional |
| No-extra-budget fit | Fits | Conditional |
| External rights | No new external rights | No new external rights |
| Security / privacy | Strong | Mixed |
| Product / UX value | Strong | Strong |
| Delivery feasibility | Mixed | Mixed |
| Evidence integrity | Strong | Mixed |
| Maintainability | Strong | Strong |

**Proposed best fit: A.** A best preserves the earlier permission separation; neither option permits row-level personal browsing.

**Evidence / closure requirements:** Team authorized report users, audit requirements and exact permission map consistent with P09.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

## Mobile UX and Flutter decisions

### U01 — Which Flutter application structure should the team adopt?

**Status:** Team; Flutter TBD · **Trace:** G4; NFR08

**Approved constraint / boundary:** Flutter/Dart is approved; Flutter implementation architecture was explicitly deferred to the team meeting. Backend DDD boundaries remain approved.

**Option A — Feature-first MVVM with repositories and selected domain use cases.** Fits Flutter guidance while allowing domain logic to stay out of widgets; avoid a use-case class for every trivial action.

**Option B — Feature-first presentation/domain/data layers throughout.** Consistent boundaries and strong isolation, but additional abstractions can slow a small team.

**Option C — Simple feature modules with services and controllers.** Lower initial ceremony, but ownership and test boundaries need discipline as offline/session logic grows.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Fits | Fits |
| No-extra-budget fit | Conditional | Conditional | Conditional |
| External rights | Verify | Verify | Verify |
| Security / privacy | Strong | Strong | Mixed |
| Product / UX value | Strong | Strong | Mixed |
| Delivery feasibility | Mixed | Mixed | Strong |
| Evidence integrity | Strong | Mixed | Strong |
| Maintainability | Strong | Strong | Mixed |

**Proposed best fit: A.** A is the proposed balance, not a locked Flutter decision. Flutter’s official architecture guide supports adapting layers to actual complexity.

**Evidence / closure requirements:** Team familiarity, one representative scan/session flow prototype and package rights; source X01.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### U02 — Which Flutter state-management approach fits the team?

**Status:** Team; Flutter TBD · **Trace:** G4; SES01; QUE01

**Approved constraint / boundary:** No state library is approved; weekly session, queue and SSE state must remain coherent.

**Option A — Riverpod with explicit state models and repository boundaries.** Useful dependency/state composition; generator choice and exact version still need review.

**Option B — BLoC/Cubit with explicit events or actions.** Strong transition visibility, but more code and a team learning cost may be involved.

**Option C — Framework-native ChangeNotifier/ValueNotifier with disciplined boundaries.** Fewer external packages; complex asynchronous state may require more manual coordination.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Fits | Fits |
| No-extra-budget fit | Conditional | Conditional | Fits |
| External rights | Verify | Verify | No new external rights |
| Security / privacy | Strong | Strong | Mixed |
| Product / UX value | Strong | Strong | Mixed |
| Delivery feasibility | Mixed | Mixed | Strong |
| Evidence integrity | Mixed | Mixed | Strong |
| Maintainability | Strong | Strong | Mixed |

**Proposed best fit: A.** A is a provisional fit for asynchronous feature state; B is equally credible if the team is more fluent in it. Validate with the same small flow.

**Evidence / closure requirements:** Team experience and prototype maintainability; exact packages/licenses and generator dependencies. Riverpod license inspected, not all candidates cleared; X02.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### U03 — How should navigation and top-level tabs be organized?

**Status:** Team; Flutter TBD · **Trace:** D28; D34; D39

**Approved constraint / boundary:** Scan, history, preferences, discovery and registered Ask Shufia access are required capabilities; the old five-tab layout is only a proposal.

**Option A — Five destinations: For You, Scan, History, Ask Shufia, Profile.** Makes every major capability visible, but needs good guest/blocked-state behavior and small-screen testing.

**Option B — Four destinations with Ask Shufia reached contextually and from a menu.** Reduces tab crowding, but general assistant discovery may be weaker.

**Option C — Home-centered navigation with scan as the primary action.** Can emphasize the core task, but secondary features may become harder to find.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Fits | Fits |
| No-extra-budget fit | Conditional | Conditional | Conditional |
| External rights | Verify | Verify | Verify |
| Security / privacy | Strong | Strong | Mixed |
| Product / UX value | Strong | Mixed | Strong |
| Delivery feasibility | Mixed | Strong | Mixed |
| Evidence integrity | Mixed | Mixed | Mixed |
| Maintainability | Strong | Mixed | Mixed |

**Proposed best fit: A.** A is a useful wireframe candidate, not an approval; test against first-time scan and returning-user tasks.

**Evidence / closure requirements:** Team navigation prototype, guest capability decisions and accessibility checks; routing/deep-link package choice remains part of the same review.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### U04 — How should semantic result information appear on mobile?

**Status:** Team; Flutter TBD · **Trace:** D35; A6; SCN02

**Approved constraint / boundary:** Identity, prominent personal/high-importance findings, separate general score/compatibility, ingredients/nutrition, evidence and actions are approved content priorities.

**Option A — Compact summary with expandable sections in the approved order.** Keeps critical information visible without forcing a long first screen.

**Option B — One continuous detailed result page.** Easy to scan vertically and search, but lengthy evidence can bury actions.

**Option C — Summary plus separate detail tabs.** Reduces page length, but can hide uncertainty or important findings behind tabs.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Fits | Fits |
| No-extra-budget fit | Conditional | Conditional | Conditional |
| External rights | Verify | Verify | Verify |
| Security / privacy | Strong | Strong | Mixed |
| Product / UX value | Strong | Mixed | Mixed |
| Delivery feasibility | Mixed | Strong | Mixed |
| Evidence integrity | Strong | Mixed | Strong |
| Maintainability | Strong | Strong | Mixed |

**Proposed best fit: A.** A best fits the approved prominence rules; visual language must not imply that a general score overrides a personal conflict.

**Evidence / closure requirements:** Team mockups, screen-reader reading order, large-text behavior and task comprehension tests.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### U05 — How are old results and newly assessed results presented together?

**Status:** Team; Flutter TBD · **Trace:** D2; DISC08; PRF02

**Approved constraint / boundary:** Historical results retain versioned snapshots; stale indicators do not silently rerun analysis or rewrite history.

**Option A — Show the dated snapshot and an explicit reassess action.** Clear audit trail and predictable resource use; user chooses new work.

**Option B — Default to the latest available result with a visible history switch.** Convenient, but needs strong labels so the original scan result is not mistaken for the new one.

**Option C — Side-by-side old/new view on demand.** Explains changes well but adds mobile density and interaction complexity.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Fits | Fits |
| No-extra-budget fit | Fits | Fits | Conditional |
| External rights | No new external rights | No new external rights | No new external rights |
| Security / privacy | Strong | Strong | Strong |
| Product / UX value | Strong | Mixed | Strong |
| Delivery feasibility | Strong | Mixed | Mixed |
| Evidence integrity | Strong | Mixed | Strong |
| Maintainability | Strong | Strong | Strong |

**Proposed best fit: A.** A is the simplest default; C can be an optional comparison view if the team approves its UX cost.

**Evidence / closure requirements:** Examples of changed profile, product formulation, catalogue revision and scoring rule; no automatic reassessment implied.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### U06 — Should comparison slots survive restart and device changes?

**Status:** Team; Flutter TBD · **Trace:** D1; DISC01–04

**Approved constraint / boundary:** Two comparison slots, same-group validation and versioned comparison runs are approved. Slot persistence is not yet specified.

**Option A — Persist slots locally on the same device/account.** Convenient restart behavior with limited sync complexity; clear slots on explicit owner change.

**Option B — Persist slots in AppDB and sync per consumer.** Cross-device continuity, but adds revision/conflict handling and extra personal state.

**Option C — Keep slots only in the active app session.** Simplest, but users lose their comparison selection after termination.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Fits | Fits |
| No-extra-budget fit | Conditional | Conditional | Fits |
| External rights | Verify | Verify | No new external rights |
| Security / privacy | Strong | Mixed | Strong |
| Product / UX value | Strong | Strong | Weak |
| Delivery feasibility | Mixed | Mixed | Strong |
| Evidence integrity | Strong | Mixed | Strong |
| Maintainability | Strong | Mixed | Mixed |

**Proposed best fit: A.** A best matches a mobile comparison task without introducing more cross-device state.

**Evidence / closure requirements:** Team restart/logout/import semantics, guest behavior and exact stale-slot presentation.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### U07 — How should queue-full and unreadable-photo cases be handled?

**Status:** Team; Flutter TBD · **Trace:** B3; B6; QUE01–03

**Approved constraint / boundary:** A third pending photo is rejected; accepted server work frees a slot. Successful product results are shown without forcing correction of a failed sibling.

**Option A — Explain the limit and offer explicit delete/replace or retake controls.** Makes destructive actions intentional and gives a direct recovery path.

**Option B — Block capture with a link to the queue only.** Simple and safe, but adds navigation and less guidance.

**Option C — Allow camera preview then require explicit replacement before saving.** Supports composing the next shot, but must not quietly create a third queued photo.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Fits | Conditional |
| No-extra-budget fit | Fits | Fits | Conditional |
| External rights | No new external rights | No new external rights | No new external rights |
| Security / privacy | Strong | Strong | Strong |
| Product / UX value | Strong | Mixed | Strong |
| Delivery feasibility | Strong | Strong | Mixed |
| Evidence integrity | Strong | Strong | Mixed |
| Maintainability | Strong | Mixed | Strong |

**Proposed best fit: A.** A is the clearest fit. Never silently discard the oldest capture or show a failed sibling as a successful result.

**Evidence / closure requirements:** Prototype full queue, expired photo, unreadable region, cancellation and partial success cases.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### U08 — How are 18:00 and 21:00 photo reminders aggregated?

**Status:** Team; Flutter TBD · **Trace:** E1; QUE05; NOT01

**Approved constraint / boundary:** Only eligible pending captures within their 24-hour window may be reminded; local timezone rules and user settings apply.

**Option A — One queue summary per eligible reminder time per device.** Avoids multiple notifications when two photos are pending; requires deterministic deduplication.

**Option B — One notification per photo per eligible time.** More specific, but can generate unnecessary repeated interruptions.

| Criterion | A | B |
| --- | --- | --- |
| Approved constraints | Fits | Fits |
| No-extra-budget fit | Fits | Fits |
| External rights | No new external rights | No new external rights |
| Security / privacy | Strong | Strong |
| Product / UX value | Strong | Mixed |
| Delivery feasibility | Mixed | Mixed |
| Evidence integrity | Strong | Mixed |
| Maintainability | Strong | Strong |

**Proposed best fit: A.** A best fits the small queue and reminder intent; no reminders should imply upload has occurred.

**Evidence / closure requirements:** Team deduplication key, timezone-change/reboot behavior and expired/accepted-photo examples. Exact delivery time is OS-dependent; X03.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### U09 — How should the device enforce the 24-hour photo limit across clock changes?

**Status:** Team; Flutter TBD · **Trace:** B5; E1; QUE04

**Approved constraint / boundary:** The TTL starts at capture; offline capture is allowed. Device time may change or reset and must not silently extend the queue indefinitely.

**Option A — Combine persisted capture time with monotonic elapsed time when available.** Detects many clock anomalies; reboot uncertainty still needs an explicit conservative rule.

**Option B — Use wall-clock time with anomaly detection and user explanation.** Simpler implementation, but cannot fully establish elapsed time after offline clock manipulation.

**Option C — Use last trusted server time plus elapsed-time estimates.** Can improve continuity, but a first-time offline device may have no trusted baseline.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Fits | Fits |
| No-extra-budget fit | Conditional | Conditional | Conditional |
| External rights | Verify | Verify | Verify |
| Security / privacy | Strong | Mixed | Strong |
| Product / UX value | Strong | Mixed | Strong |
| Delivery feasibility | Mixed | Strong | Mixed |
| Evidence integrity | Strong | Strong | Mixed |
| Maintainability | Strong | Mixed | Mixed |

**Proposed best fit: A.** A with a documented reboot/anomaly fallback is the best starting point; the team must choose the uncertainty behavior explicitly.

**Evidence / closure requirements:** Android storage/time APIs, reboot and time-travel tests, and a no-silent-extension policy; server upload acceptance still validates its own requirements.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### U10 — How are background upload, notification controls and secure local access implemented?

**Status:** Team; Flutter TBD · **Trace:** E3; SES01; QUE02; NFR01

**Approved constraint / boundary:** Wi-Fi auto-upload/cellular-off default, offline captures, local device biometrics and explicit logout semantics are approved. Flutter packages remain TBD.

**Option A — Platform-backed background work and secure storage behind app interfaces.** Keeps platform constraints explicit and enables package replacement; requires plugin and device validation.

**Option B — Foreground-only automatic upload with local reminder support.** Simpler, but changes the seamless background behavior and needs an explicit scope adjustment.

**Option C — Custom native bridges for background work, secure storage and links.** Greater control, but more security-sensitive platform code to maintain.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Conditional | Fits |
| No-extra-budget fit | Conditional | Conditional | Conditional |
| External rights | Verify | Verify | Verify |
| Security / privacy | Strong | Mixed | Strong |
| Product / UX value | Strong | Strong | Mixed |
| Delivery feasibility | Mixed | Strong | Risk |
| Evidence integrity | Strong | Mixed | Mixed |
| Maintainability | Strong | Mixed | Strong |

**Proposed best fit: A.** A is the best architectural fit; a local biometric unlock does not substitute for required fresh server-verifiable proof.

**Evidence / closure requirements:** Team package/OS support matrix, background constraints, notification permissions, separate purchase/photo/result controls, deep links and secure-storage tests; X03.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### U11 — How is the weekly verification prompt deferred during ongoing use?

**Status:** Team; Flutter TBD · **Trace:** SES01–03

**Approved constraint / boundary:** Per-device weekly freshness, continued ongoing use and prompting at next opening/return are approved; reconnects and refresh do not reset the timer.

**Option A — Evaluate on foreground entry with one coordinated prompt and resumable task.** Preserves ongoing work, avoids duplicate dialogs and resumes only authorized pending actions after success.

**Option B — Show a nonblocking due notice during use and require verification at the next foreground entry.** Provides warning but adds another state and must not accidentally become a mid-task blocking gate.

| Criterion | A | B |
| --- | --- | --- |
| Approved constraints | Fits | Fits |
| No-extra-budget fit | Conditional | Conditional |
| External rights | Verify | Verify |
| Security / privacy | Strong | Strong |
| Product / UX value | Strong | Strong |
| Delivery feasibility | Mixed | Mixed |
| Evidence integrity | Strong | Mixed |
| Maintainability | Strong | Mixed |

**Proposed best fit: A.** A is the simplest fit. Phone biometric unlock alone does not reset server-verifiable weekly freshness.

**Evidence / closure requirements:** Team app lifecycle definitions, foreground/background edge cases, offline due state and prompt cancellation/resume tests.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### U12 — How are camera images minimized before upload?

**Status:** Team; Flutter TBD + OCR research · **Trace:** B1; NFR02; NFR05

**Approved constraint / boundary:** Images are private and resource-bounded; up to two product regions must stay separate. Background and nonproduct content is not needed for assessment.

**Option A — Crop relevant regions, remove unnecessary metadata and use validated size/quality bounds.** Reduces privacy exposure and bandwidth, conditional on preserving readable label detail.

**Option B — Upload the full image after metadata removal.** Simpler region recovery, but sends more background content and consumes more storage.

**Option C — Let users choose a crop with a bounded full-image fallback.** More control, but adds interaction and another failure path.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Conditional | Conditional |
| No-extra-budget fit | Conditional | Conditional | Conditional |
| External rights | Verify | Verify | Verify |
| Security / privacy | Strong | Mixed | Strong |
| Product / UX value | Strong | Strong | Strong |
| Delivery feasibility | Mixed | Mixed | Mixed |
| Evidence integrity | Strong | Mixed | Mixed |
| Maintainability | Strong | Mixed | Mixed |

**Proposed best fit: A.** A is the best default after OCR quality testing; do not select compression dimensions without representative measurements.

**Evidence / closure requirements:** Team metadata policy, crop/detection prototype and OCR comparison before/after minimization; exact limits belong in O09.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

## Guests, identity and sensitive workflows

### I01 — What exactly may a guest do beyond scanning and limited saved preferences?

**Status:** Team · **Trace:** C1; D10; ASK01; FBK01

**Approved constraint / boundary:** Guest ownership is pseudonymous and proof-bound, not truly anonymous. Chat and feedback are registered-only; guest discovery remains TBD.

**Option A — Limited scan/history/preferences and nonpersonalized discovery preview.** Gives a useful trial while reserving richer personalization and Ask Shufia for registration.

**Option B — Limited scan/history/preferences only; discovery requires registration.** Smaller policy surface, but gives a narrower preview.

**Option C — Limited personalized discovery using explicitly supplied guest preferences.** More representative trial, but adds privacy, eligibility and quota decisions for guests.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Fits | Conditional |
| No-extra-budget fit | Fits | Fits | Conditional |
| External rights | No new external rights | No new external rights | No new external rights |
| Security / privacy | Strong | Strong | Mixed |
| Product / UX value | Strong | Mixed | Strong |
| Delivery feasibility | Mixed | Strong | Mixed |
| Evidence integrity | Strong | Strong | Mixed |
| Maintainability | Strong | Mixed | Mixed |

**Proposed best fit: A.** A is a balanced proposed capability matrix; limits must be separately calibrated, not silently unrestricted.

**Evidence / closure requirements:** Team writes allow/deny matrix for every route and screen, with per-guest resource budgets and exact stored preference fields.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### I02 — How is guest access recovered after device loss or reinstall?

**Status:** Team + privacy research · **Trace:** C4; ONB04; NFR01

**Approved constraint / boundary:** The randomized public identifier is not an ownership credential. No ownership recovery can rely on knowing that identifier alone.

**Option A — No guest recovery without existing ownership proof; registration is the durable recovery path.** Keeps the boundary simple and avoids identity claims that cannot be verified.

**Option B — Offer an explicit exportable recovery secret.** Can preserve guest access, but adds another high-value credential and support flow.

**Option C — Platform-protected credential restoration where available.** May be seamless, but backup/restore security and cross-device semantics need verification.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Conditional | Conditional |
| No-extra-budget fit | Fits | Conditional | Conditional |
| External rights | No new external rights | Verify | Verify |
| Security / privacy | Strong | Mixed | Strong |
| Product / UX value | Strong | Strong | Strong |
| Delivery feasibility | Strong | Mixed | Unknown |
| Evidence integrity | Strong | Mixed | Mixed |
| Maintainability | Strong | Mixed | Mixed |

**Proposed best fit: A.** A is the smallest safe default, provided the limitation is clearly explained before loss. Guest inactivity expiry remains a P05 policy.

**Evidence / closure requirements:** Team guest lifecycle, device backup behavior and credential cleanup/import rules; no email recovery is implied for an unidentified guest.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### I03 — How may users decline or abandon a guest import with unresolved allergy conflicts?

**Status:** Team · **Trace:** C2; C3; ONB05

**Approved constraint / boundary:** Once an import conflict workflow is active, application access stays gated until each conflict is declared, removed or explicitly unanswered. Dismissing a prompt leaves the gate active.

**Option A — Allow declining before import starts; require explicit resolution once started.** Fits the approved gate directly, but users cannot casually abandon a started import.

**Option B — Permit an explicit transactional abort that proves no imported changes remain.** Better escape path, but the team must decide whether this counts as ending the conflict workflow and amend the gate rule explicitly.

| Criterion | A | B |
| --- | --- | --- |
| Approved constraints | Fits | Conditional |
| No-extra-budget fit | Fits | Conditional |
| External rights | No new external rights | No new external rights |
| Security / privacy | Strong | Strong |
| Product / UX value | Strong | Strong |
| Delivery feasibility | Mixed | Mixed |
| Evidence integrity | Strong | Mixed |
| Maintainability | Strong | Mixed |

**Proposed best fit: A.** A preserves the current approval. B is a clearly identified proposed change, not an already approved way around the gate.

**Evidence / closure requirements:** Team step-by-step preview/start/resolve/cancel/interruption cases and exact meaning of “import started”.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### I04 — How are contradictory non-allergy restrictions resolved during AND import?

**Status:** Team · **Trace:** A4; C2; ONB05

**Approved constraint / boundary:** Guest import must not weaken restrictions; allergies are explicitly re-prompted. Soft preferences must not masquerade as hard exclusions.

**Option A — Keep both hard restrictions and flag an unsatisfiable combination for explicit editing.** Preserves AND logic and explains why no products qualify.

**Option B — Prompt to resolve every contradiction before committing import.** Creates a consistent profile, but adds more blocking setup decisions.

**Option C — Commit hard restrictions, keep conflicting soft preferences separately.** Preserves explicit hard constraints while avoiding artificial hard conflicts from tastes.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Conditional | Conditional |
| No-extra-budget fit | Fits | Conditional | Conditional |
| External rights | No new external rights | No new external rights | No new external rights |
| Security / privacy | Strong | Mixed | Strong |
| Product / UX value | Strong | Strong | Strong |
| Delivery feasibility | Mixed | Mixed | Mixed |
| Evidence integrity | Strong | Strong | Strong |
| Maintainability | Strong | Strong | Strong |

**Proposed best fit: A.** A is the baseline for hard restrictions; C becomes meaningful after S08 defines typed soft preferences.

**Evidence / closure requirements:** Team merge truth tables for duplicated values, incompatible restrictions, none declared, unanswered and conflicting soft selections.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### I05 — What is the consumer account link and unlink workflow?

**Status:** Team + integration research · **Trace:** C5; SES03; NFR01

**Approved constraint / boundary:** Never auto-link accounts because emails match. Password, passkey and Google/Apple routes require verified ownership and last-usable-route protection.

**Option A — Link from an authenticated account with fresh proof of both sides; unlink with fresh proof.** Clear ownership and recovery boundaries; identity-provider guarantees must be tested.

**Option B — Start linking from sign-in after both accounts are independently verified.** Useful recovery UX, but conflict and session-transition handling are more complex.

| Criterion | A | B |
| --- | --- | --- |
| Approved constraints | Fits | Conditional |
| No-extra-budget fit | Conditional | Conditional |
| External rights | Verify | Verify |
| Security / privacy | Strong | Mixed |
| Product / UX value | Strong | Strong |
| Delivery feasibility | Mixed | Mixed |
| Evidence integrity | Strong | Mixed |
| Maintainability | Strong | Mixed |

**Proposed best fit: A.** A is the simplest primary flow. B can be an additional carefully specified recovery path rather than automatic email merging.

**Evidence / closure requirements:** Provider subject/email semantics, duplicate-account cases, provider outage behavior and exact passkey/password fallback routes.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### I06 — How is fresh Google/Apple verification proven for weekly and sensitive prompts?

**Status:** AM + integration research · **Trace:** C5; SES02–03

**Approved constraint / boundary:** Provider users reverify through their provider; they are not required to create a Shufia password. Ordinary refresh tokens do not count as fresh verification.

**Option A — Use provider-supported fresh authentication with server-validated evidence.** Fits the approved experience if the provider actually supplies sufficient guarantees.

**Option B — Offer a Shufia passkey as an additional fresh-verification route.** Useful fallback when explicitly enrolled; cannot silently become mandatory for all provider users.

**Option C — Defer enabling that provider route until freshness is demonstrable.** Preserves the security requirement but leaves an approved login integration incomplete until verified.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Conditional | Conditional | Conditional |
| No-extra-budget fit | Conditional | Conditional | Conditional |
| External rights | Verify | Verify | No new external rights |
| Security / privacy | Strong | Strong | Strong |
| Product / UX value | Strong | Strong | Mixed |
| Delivery feasibility | Unknown | Mixed | Strong |
| Evidence integrity | Mixed | Mixed | Strong |
| Maintainability | Strong | Mixed | Strong |

**Proposed best fit: A.** A is the intended route; B is optional and C is the honest readiness gate if freshness cannot be established.

**Evidence / closure requirements:** AM/integration documentation and end-to-end proof of nonce/audience/issuer, authentication time or equivalent guarantees, replay protection and account binding.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### I07 — Which maintained libraries implement passkey verification and identity adapters?

**Status:** Team + integration research · **Trace:** F1; NFR01; NFR11

**Approved constraint / boundary:** Server verifies challenge, RP ID, origin and user verification. Staff require separate passkeys; package choice is not approved.

**Option A — A maintained open-source WebAuthn verifier and narrow provider adapters.** Avoids implementing protocol cryptography while retaining realm-specific policies.

**Option B — Self-hosted identity service behind the approved session boundary.** Can centralize protocol support, but adds another service and complex fit with custom opaque sessions/journaling.

**Option C — Implement protocol verification directly.** Maximal control but high security review burden; not a good default for the project.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Conditional | Conditional |
| No-extra-budget fit | Conditional | Conditional | Conditional |
| External rights | Verify | Verify | No new external rights |
| Security / privacy | Strong | Mixed | Risk |
| Product / UX value | Strong | Strong | Strong |
| Delivery feasibility | Mixed | Unknown | Risk |
| Evidence integrity | Strong | Mixed | Risk |
| Maintainability | Strong | Mixed | Weak |

**Proposed best fit: A.** A is the best fit; library selection requires exact version, rights, protocol coverage and maintenance checks.

**Evidence / closure requirements:** Team candidate review, negative protocol tests and supported Android/provider passkey flows; no package is declared safe by this recommendation.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### I08 — How long do pending verification, invitation and recovery workflows remain usable?

**Status:** Team + abuse/capacity review · **Trace:** F1; ONB01; ADM02; NFR01

**Approved constraint / boundary:** Email proofs are minted at dispatch, stored only as purpose-bound verifiers; siblings share an original workflow deadline and one redemption consumes the stage.

**Option A — Purpose-specific bounded lifetimes, resend cooldowns and sibling caps.** Matches different risks and preserves the original workflow deadline across retries.

**Option B — One conservative lifetime and resend cap for all email workflows.** Simpler, but invitation and password-reset needs may differ substantially.

| Criterion | A | B |
| --- | --- | --- |
| Approved constraints | Fits | Fits |
| No-extra-budget fit | Fits | Fits |
| External rights | No new external rights | No new external rights |
| Security / privacy | Strong | Strong |
| Product / UX value | Strong | Mixed |
| Delivery feasibility | Mixed | Mixed |
| Evidence integrity | Strong | Mixed |
| Maintainability | Strong | Strong |

**Proposed best fit: A.** A is the best policy structure. Exact durations, counts and attempt limits require explicit calibration; they are not chosen here.

**Evidence / closure requirements:** Team fills a matrix per purpose: original deadline, dispatched-proof lifetime, resend cooldown, sibling cap and redemption attempt budget.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### I09 — What no-extra-budget email delivery path is feasible?

**Status:** AM + deployment research · **Trace:** F1; ONB01; NOT04

**Approved constraint / boundary:** The dedicated identity-email queue and narrowly privileged worker are approved; raw proofs stay out of persistent app payloads and logs.

**Option A — Eligible SMTP relay already included with the server/domain arrangement.** Potentially low operational burden, but sending rights, quotas and provider retention must be verified.

**Option B — Self-hosted mail transport on the existing server.** Open-source transport can fit the software rule, but deliverability, IP reputation and operations are unverified.

**Option C — Demo mail sink only, with live delivery explicitly incomplete.** Useful integration testing without sending real messages, but not a substitute for verified registration delivery.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Conditional | Conditional | Conditional |
| No-extra-budget fit | Conditional | Conditional | Conditional |
| External rights | Verify | Verify | Verify |
| Security / privacy | Strong | Mixed | Strong |
| Product / UX value | Strong | Mixed | Strong |
| Delivery feasibility | Unknown | Unknown | Strong |
| Evidence integrity | Mixed | Mixed | Mixed |
| Maintainability | Strong | Mixed | Mixed |

**Proposed best fit: A.** A is preferred only if actually available at no added cost. B needs a practical delivery probe; C is a test tool, not the final feature.

**Evidence / closure requirements:** Server outbound-mail policy, DNS/SPF/DKIM/DMARC control, mailbox tests, quotas, software rights and proof-handling retention.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### I10 — What are the remaining numerical abuse limits for identity and staff recovery?

**Status:** Team + abuse/capacity review · **Trace:** F1; SES03; ADM08; NFR01

**Approved constraint / boundary:** No routine password changes or permanent attacker-triggered account lock. Recovery preserves roles and uses approved independent approval/operator boundaries.

**Option A — Separate route/account/device/network budgets with bounded challenge and recovery attempts.** Balances distributed abuse and denial-of-service risks, conditional on measured limits.

**Option B — Uniform per-network limits with manual review escalation.** Simple baseline, but shared networks and distributed attackers can make it unfair or ineffective.

| Criterion | A | B |
| --- | --- | --- |
| Approved constraints | Fits | Fits |
| No-extra-budget fit | Fits | Fits |
| External rights | No new external rights | No new external rights |
| Security / privacy | Strong | Mixed |
| Product / UX value | Strong | Mixed |
| Delivery feasibility | Mixed | Strong |
| Evidence integrity | Strong | Strong |
| Maintainability | Strong | Mixed |

**Proposed best fit: A.** A best fits the security design; choose recovery-code count, challenge expiry, freshness and attempt limits in a dedicated policy matrix.

**Evidence / closure requirements:** Load and abuse scenarios, shared-campus network cases and staff recovery drills; values must not contradict locked session/five-minute grant durations.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### I11 — How should password-blocklist data and recovery-code count be chosen?

**Status:** Team + rights/abuse research · **Trace:** F1; NFR01; NFR11

**Approved constraint / boundary:** Argon2id and 15–128 Unicode-codepoint password policy are approved. Known-bad blocklist source and recovery-code quantity remain unspecified.

**Option A — Local eligible blocklist and a small documented set of single-use recovery codes.** Avoids sending candidate passwords externally; blocklist updates and count need explicit operational policy.

**Option B — Local curated minimum list and later expanded licensed dataset.** Lower initial dependency but weaker common-password coverage until expanded.

| Criterion | A | B |
| --- | --- | --- |
| Approved constraints | Fits | Fits |
| No-extra-budget fit | Conditional | Conditional |
| External rights | Verify | Verify |
| Security / privacy | Strong | Mixed |
| Product / UX value | Strong | Strong |
| Delivery feasibility | Mixed | Mixed |
| Evidence integrity | Strong | Mixed |
| Maintainability | Strong | Mixed |

**Proposed best fit: A.** A is the better end state. This card selects the policy path; code count and source must still be recorded with evidence, not inferred.

**Evidence / closure requirements:** Exact blocklist license/update path, no plaintext-password logging, usability review of saving codes and approved number/replacement behavior.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

## Purchases, feedback and community

### F01 — Who can see reviews and ratings?

**Status:** Express team hold · **Trace:** G3; D21; FBK01–04

**Approved constraint / boundary:** Registered feedback is optional, one current review per product with revisions. Public visibility and community reputation are not approved.

**Option A — Private feedback initially; public review capability deferred.** Useful for personal history and eligible ML evaluation without immediate moderation or identity display commitments.

**Option B — Explicitly opt-in public reviews plus private feedback.** Adds community value, but needs moderation, display identity and deletion rules first.

**Option C — User-selectable private/public visibility for every submission.** Most control, but increases UX, state transitions and moderation complexity.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Conditional | Conditional |
| No-extra-budget fit | Fits | Conditional | Conditional |
| External rights | No new external rights | Verify | Verify |
| Security / privacy | Strong | Mixed | Mixed |
| Product / UX value | Strong | Strong | Strong |
| Delivery feasibility | Strong | Mixed | Risk |
| Evidence integrity | Strong | Mixed | Mixed |
| Maintainability | Strong | Strong | Strong |

**Proposed best fit: A.** A is the best initial fit while policy is unresolved; B or C can be chosen if their full operational obligations are accepted.

**Evidence / closure requirements:** Team visibility policy, lawful publication basis, moderation capacity and permitted use in aggregate scores/training.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### F02 — What identity and moderation model is required if reviews become public?

**Status:** Conditional on F01 · **Trace:** G3; F2; FBK01

**Approved constraint / boundary:** Public reviews cannot be enabled by default from the existing private feedback design. Staff do not gain unrestricted profile access.

**Option A — Pseudonymous display with report/review workflow and scoped moderator permissions.** Balances accountability and privacy, but requires abuse controls and user-facing rules.

**Option B — Pre-publication moderation for all public content.** More control before exposure, but creates a review bottleneck and delays visibility.

**Option C — No public text; publish only privacy-reviewed aggregates.** Smaller moderation surface, but less qualitative community feedback and still needs cohort/quality safeguards.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Conditional | Conditional | Conditional |
| No-extra-budget fit | Conditional | Conditional | Conditional |
| External rights | Verify | Verify | No new external rights |
| Security / privacy | Strong | Strong | Strong |
| Product / UX value | Strong | Strong | Strong |
| Delivery feasibility | Mixed | Risk | Strong |
| Evidence integrity | Strong | Strong | Strong |
| Maintainability | Strong | Strong | Mixed |

**Proposed best fit: C.** C is the smallest conditional expansion. If public text is selected, A is more scalable than universal manual pre-approval.

**Evidence / closure requirements:** Team moderation rules, appeal/report process, role assignment, display-name policy, edit/delete effects and abuse examples.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### F03 — How are category-specific 1–5 rating criteria defined?

**Status:** Team · **Trace:** G3; D37–38; FBK02

**Approved constraint / boundary:** Feedback can describe products tried without purchase, including gifts or samples. User ratings never become scientific health scores.

**Option A — Small reviewed criteria set per functional group.** Relevant to shampoo versus food and easier to compare; criteria changes require versions.

**Option B — One generic overall satisfaction rating plus optional text.** Simple and comparable, but less explanatory signal for personalization.

**Option C — Generic core rating plus optional category-specific criteria.** Flexible, but missing criteria and aggregation require explicit rules.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Fits | Fits |
| No-extra-budget fit | Fits | Fits | Fits |
| External rights | No new external rights | No new external rights | No new external rights |
| Security / privacy | Strong | Strong | Strong |
| Product / UX value | Strong | Strong | Strong |
| Delivery feasibility | Mixed | Strong | Mixed |
| Evidence integrity | Strong | Mixed | Mixed |
| Maintainability | Strong | Mixed | Mixed |

**Proposed best fit: A.** A best reflects the original category-sensitive feedback requirement; keep the form short and optional.

**Evidence / closure requirements:** Team criteria list and examples, wording tests, missing-answer policy and versioned interpretation of old ratings.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### F04 — What happens when two private product identities link to the same canonical product?

**Status:** AM + team · **Trace:** D3; D12; FBK03

**Approved constraint / boundary:** One current review per product and immutable historical references are approved; canonical-link collisions remain unresolved.

**Option A — Preserve both historical revisions and ask the user which current review represents the linked product.** Avoids silently overwriting feedback, but adds a resolution state.

**Option B — Keep reviews attached to original observations; aggregate only after explicit identity reconciliation.** Least destructive and simpler provenance, but duplicates may remain outside canonical aggregates.

**Option C — Use the latest submitted review as current, retaining prior revisions.** Deterministic, but may conflate different formulations or user intent.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Fits | Conditional |
| No-extra-budget fit | Conditional | Fits | Conditional |
| External rights | No new external rights | No new external rights | No new external rights |
| Security / privacy | Strong | Strong | Mixed |
| Product / UX value | Strong | Strong | Strong |
| Delivery feasibility | Mixed | Strong | Mixed |
| Evidence integrity | Strong | Strong | Risk |
| Maintainability | Strong | Mixed | Mixed |

**Proposed best fit: B.** B is the safest initial behavior; A is a useful later explicit resolution workflow if canonical aggregation is approved.

**Evidence / closure requirements:** AM identity model, team same-product versus same-formulation rules and examples of conflicting criteria/text.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### F05 — How are bought, tried, not bought and unanswered represented?

**Status:** Team · **Trace:** D4; D38; ACT01–05

**Approved constraint / boundary:** Purchase and use are distinct; feedback does not require purchase. A “not bought” correction can logically void its linked purchase.

**Option A — Separate purchase-response state, dated purchase events and optional use/tried state.** Expresses gifts, samples and repeat purchases without fabricating transactions.

**Option B — Purchase state plus “tried without purchase” only in the review flow.** Smaller model, but use status outside reviews is less explicit.

| Criterion | A | B |
| --- | --- | --- |
| Approved constraints | Fits | Fits |
| No-extra-budget fit | Fits | Fits |
| External rights | No new external rights | No new external rights |
| Security / privacy | Strong | Strong |
| Product / UX value | Strong | Strong |
| Delivery feasibility | Mixed | Strong |
| Evidence integrity | Strong | Mixed |
| Maintainability | Strong | Mixed |

**Proposed best fit: A.** A best preserves the approved distinctions; it does not introduce stores, prices or ordering.

**Evidence / closure requirements:** Team transition table for unanswered, bought, not bought, tried without purchase and correction/reversal cases.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### F06 — What are the purchase-date defaults and validation rules?

**Status:** Team; Flutter TBD · **Trace:** D4; ACT02–03

**Approved constraint / boundary:** Dated and repeated purchases are approved; no stores or prices are collected. The same physical purchase must not be duplicated by retries.

**Option A — Default to today in the user’s timezone, with explicit editable date and no future date.** Simple mobile entry and clear event semantics; historical correction remains possible.

**Option B — Require a date selection without a default.** Avoids accidental “today”, but adds friction to a small optional interaction.

**Option C — Allow unknown date as an explicit state.** Truthful when memory is uncertain, but changes the approved dated-purchase expectation and downstream queries.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Fits | Conditional |
| No-extra-budget fit | Fits | Fits | Conditional |
| External rights | No new external rights | No new external rights | No new external rights |
| Security / privacy | Strong | Strong | Strong |
| Product / UX value | Strong | Mixed | Strong |
| Delivery feasibility | Strong | Strong | Mixed |
| Evidence integrity | Strong | Strong | Mixed |
| Maintainability | Strong | Mixed | Mixed |

**Proposed best fit: A.** A is the best default proposal. The team must confirm date bounds and whether unknown dates are allowed.

**Evidence / closure requirements:** Team late-entry, timezone, repeat-purchase and mistaken-reminder examples; no inferred purchase date from scan alone.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### F07 — When should the one purchase reminder be sent and expire?

**Status:** Team · **Trace:** E2; ACT04; NOT01

**Approved constraint / boundary:** At most one reminder per eligible scan item; users can disable purchase reminders. Exact timing and expiry are unapproved.

**Option A — Next suitable local-evening window, within a bounded relevance period.** Matches the original shopping context, but needs a chosen delay and expiry rule.

**Option B — A fixed elapsed delay after the result becomes available.** Predictable implementation but may notify during inconvenient local hours.

**Option C — User-selected reminder time with a sensible default.** More control, but adds setup for an optional feature.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Fits | Fits |
| No-extra-budget fit | Fits | Fits | Fits |
| External rights | No new external rights | No new external rights | No new external rights |
| Security / privacy | Strong | Strong | Strong |
| Product / UX value | Strong | Mixed | Strong |
| Delivery feasibility | Mixed | Mixed | Mixed |
| Evidence integrity | Strong | Mixed | Mixed |
| Maintainability | Strong | Strong | Mixed |

**Proposed best fit: A.** A is the best provisional fit. “Next day at 18:00” is an earlier proposal, not an already approved timestamp rule.

**Evidence / closure requirements:** Team delay, quiet hours, timezone handling, expiry, permission denial and already-answered suppression examples.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### F08 — How should repeated scans of the same product affect reminder delivery?

**Status:** Team · **Trace:** E2; ACT03–05

**Approved constraint / boundary:** The approved allowance is per scan item; a purchase response suppresses its linked reminder. Distinct physical purchases remain separate.

**Option A — Bundle eligible reminders without inferring that separate scans are one purchase.** Reduces notification noise while retaining separate response targets.

**Option B — Notify each eligible scan item independently.** Simple mapping, but repeated scans can create a noisy experience.

**Option C — Ask users to associate a response with selected scans.** Explicit and flexible, but adds an extra interaction and transaction semantics.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Fits | Conditional |
| No-extra-budget fit | Fits | Fits | Conditional |
| External rights | No new external rights | No new external rights | No new external rights |
| Security / privacy | Strong | Strong | Strong |
| Product / UX value | Strong | Mixed | Strong |
| Delivery feasibility | Mixed | Mixed | Mixed |
| Evidence integrity | Strong | Mixed | Mixed |
| Maintainability | Strong | Strong | Mixed |

**Proposed best fit: A.** A best balances noise and correctness. Do not silently mark multiple scans purchased from one response.

**Evidence / closure requirements:** Team bundling window, cross-scan suppression policy and examples of repeat shopping versus repeated inspection.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### F09 — How should community reputation aggregates treat sparse or biased feedback?

**Status:** Conditional on F01 + privacy review · **Trace:** G3; FBK04; P09

**Approved constraint / boundary:** User reputation is distinct from science and personal compatibility; public reputation is not yet approved.

**Option A — Do not publish reputation until quality and minimum-count rules are validated.** Avoids implying consensus from a handful of biased ratings; private feedback remains useful.

**Option B — Publish count and distribution with uncertainty and abuse controls.** More useful than a bare average, but depends on sufficient permitted data and anti-manipulation tests.

**Option C — Publish a simple mean immediately.** Easy to implement, but sparse data and duplicate/biased participation can be misleading.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Conditional | Conditional |
| No-extra-budget fit | Fits | Conditional | Conditional |
| External rights | No new external rights | No new external rights | No new external rights |
| Security / privacy | Strong | Strong | Mixed |
| Product / UX value | Strong | Strong | Mixed |
| Delivery feasibility | Strong | Mixed | Risk |
| Evidence integrity | Strong | Strong | Risk |
| Maintainability | Strong | Strong | Weak |

**Proposed best fit: A.** A is the best initial gate; B is the preferred later design if community publication is approved and validated.

**Evidence / closure requirements:** Team minimum cohort, duplicate/formulation handling, anti-abuse policy and clear separation from the general scientific score.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

## Machine learning and Ask Shufia

### M01 — Which trainable recommendation approach should be evaluated first?

**Status:** AM + team · **Trace:** G3; BR06; DISC05–07

**Approved constraint / boundary:** The proposal requires real trained/evaluated ML against a baseline. Hard eligibility remains separate from learned ranking.

**Option A — Content-based model using eligible product/profile features.** Works with a small catalogue and limited feedback; requires a real trainable component and honest labels.

**Option B — Collaborative model from user-item feedback.** Can learn shared tastes, but sparse data and privacy/training permissions are major dependencies.

**Option C — Hybrid model combining content and collaborative signals.** Potentially richer, but requires more data, validation and operational complexity.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Conditional | Conditional |
| No-extra-budget fit | Conditional | Conditional | Conditional |
| External rights | Verify | Verify | Verify |
| Security / privacy | Strong | Mixed | Strong |
| Product / UX value | Strong | Mixed | Mixed |
| Delivery feasibility | Mixed | Unknown | Risk |
| Evidence integrity | Strong | Risk | Mixed |
| Maintainability | Strong | Mixed | Strong |

**Proposed best fit: A.** A best fits a senior-project cold start; it is not approval to substitute fixed rules for trained ML.

**Evidence / closure requirements:** AM product features and model/library rights; permitted labeled dataset, training objective and held-out baseline comparison.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### M02 — What should the non-ML baseline and cold-start behavior be?

**Status:** Team + research · **Trace:** A3; G3; DISC06–07

**Approved constraint / boundary:** Discovery must not invent a preference prediction when data is missing; scientific score and rating remain separate.

**Option A — Eligibility filter plus transparent content/quality baseline.** Interpretable cold start and a meaningful comparison target for learned ranking.

**Option B — Popularity baseline from permitted aggregate feedback.** Useful only when enough representative feedback exists; early data may be biased or identifying.

**Option C — Random eligible ranking as the sole baseline.** Easy control, but too weak alone to demonstrate meaningful recommendation improvement.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Conditional | Fits |
| No-extra-budget fit | Conditional | Conditional | Fits |
| External rights | Verify | No new external rights | No new external rights |
| Security / privacy | Strong | Mixed | Strong |
| Product / UX value | Strong | Strong | Mixed |
| Delivery feasibility | Mixed | Unknown | Strong |
| Evidence integrity | Strong | Mixed | Strong |
| Maintainability | Strong | Mixed | Weak |

**Proposed best fit: A.** A is the strongest primary baseline; C can be an additional diagnostic, not the only comparator.

**Evidence / closure requirements:** Team relevance labels, eligibility semantics and baseline implementation specification; do not call unsupported items compatible.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### M03 — Which feedback events are eligible training examples?

**Status:** Express policy hold + research · **Trace:** G3; P08; BR06

**Approved constraint / boundary:** Scans, purchases, ratings and reviews are optional signals with different meaning. User-data training policy is expressly deferred.

**Option A — Start with separately permitted curated/labeled data and a documented signal dictionary.** Allows ML evaluation without assuming every scan or missing rating is a preference label.

**Option B — Use real feedback only after policy approval and explicit eligibility checks.** More realistic data, but cannot begin before rights, notices and data quality are established.

**Option C — Use synthetic interactions for development, labeled as synthetic.** Useful for pipelines and load tests; cannot establish real-user recommendation quality by itself.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Conditional | Fits |
| No-extra-budget fit | Conditional | Conditional | Conditional |
| External rights | Verify | Verify | Verify |
| Security / privacy | Strong | Strong | Strong |
| Product / UX value | Strong | Strong | Strong |
| Delivery feasibility | Mixed | Unknown | Strong |
| Evidence integrity | Strong | Mixed | Risk |
| Maintainability | Strong | Strong | Mixed |

**Proposed best fit: A.** A is the best evidence path now. C supplements engineering tests; neither silently settles the later opt-out policy.

**Evidence / closure requirements:** Dataset license/permission, label provenance, treatment of no-response and accidental scans, and leakage-resistant splits.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### M04 — How should model versions move from evaluation into serving?

**Status:** Team + research · **Trace:** DISC07–09; NFR10–11

**Approved constraint / boundary:** Scores, predictions and historical results need actual method/version references; approved hard restrictions cannot be overridden.

**Option A — Offline training with reviewed artifacts and explicit version promotion.** Reproducible and rollback-friendly without live self-modification.

**Option B — Scheduled retraining with automatic deployment after measured gates.** More adaptive but requires mature data-quality, drift and rollback controls.

**Option C — Manual retraining only for the demonstration dataset.** Small operational scope, but must still record data, code and model versions.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Conditional | Fits |
| No-extra-budget fit | Conditional | Conditional | Conditional |
| External rights | Verify | Verify | Verify |
| Security / privacy | Strong | Strong | Strong |
| Product / UX value | Strong | Mixed | Strong |
| Delivery feasibility | Mixed | Risk | Strong |
| Evidence integrity | Strong | Mixed | Strong |
| Maintainability | Strong | Strong | Mixed |

**Proposed best fit: A.** A balances serious product design with tractable controls; B should not be assumed necessary for the demo.

**Evidence / closure requirements:** Model/data licenses, evaluation report, artifact checksums, compatibility policy and documented rollback behavior.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### M05 — What is the chatbot inference placement under the budget constraint?

**Status:** AM + team · **Trace:** G1; D5; ASK01–09

**Approved constraint / boundary:** Ask Shufia is registered-only and retrieval-grounded. No provider, model or resource capacity is selected.

**Option A — Self-host an eligible model on the existing server.** Potentially avoids per-call fees but capacity, quality and model rights are unverified.

**Option B — Use an eligible externally hosted model only if a durable no-extra-cost path is proven.** May improve response quality; quotas, terms and privacy could make it ineligible.

**Option C — Hybrid local retrieval with a swappable bounded inference adapter.** Keeps architecture adaptable but does not itself solve the budget or model-quality question.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Conditional | Conditional | Conditional |
| No-extra-budget fit | Conditional | Conditional | Conditional |
| External rights | Verify | Verify | Verify |
| Security / privacy | Strong | Mixed | Strong |
| Product / UX value | Strong | Strong | Strong |
| Delivery feasibility | Unknown | Unknown | Unknown |
| Evidence integrity | Mixed | Mixed | Mixed |
| Maintainability | Strong | Mixed | Strong |

**Proposed best fit: C.** C is the best architectural preparation, conditional on A or B becoming demonstrably feasible. A free trial is not a durable budget solution.

**Evidence / closure requirements:** AM model/service rights and terms, real response evaluation, server benchmark, context limits and outbound-data policy.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### M06 — How should the assistant retrieve product and personal context?

**Status:** AM + team · **Trace:** D5; ASK02–04; ASK07

**Approved constraint / boundary:** Only authorized context is used; no arbitrary SQL, network tools or business writes. Saved answers store actual source references.

**Option A — Typed authorized retrieval queries plus bounded evidence snippets.** Strong ownership checks and explainable source selection; may need lexical search tuning.

**Option B — Typed retrieval plus a scoped embedding index.** Can improve semantic matching but adds model/index rights, resource and deletion synchronization work.

**Option C — Send a preassembled bounded product/history summary only.** Simple initial context, but may omit relevant evidence and needs traceable summary construction.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Conditional | Fits |
| No-extra-budget fit | Conditional | Conditional | Conditional |
| External rights | Verify | Verify | Verify |
| Security / privacy | Strong | Strong | Mixed |
| Product / UX value | Strong | Strong | Strong |
| Delivery feasibility | Mixed | Unknown | Mixed |
| Evidence integrity | Strong | Mixed | Mixed |
| Maintainability | Strong | Strong | Mixed |

**Proposed best fit: A.** A is the best baseline. B should be selected only if retrieval evaluation shows a useful improvement.

**Evidence / closure requirements:** AM schemas/source rights; context relevance/citation tests, ownership-negative tests and index deletion policy if selected.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### M07 — What unit and window govern the rolling chatbot allowance?

**Status:** Team + model/capacity research · **Trace:** D5; ASK05; NFR05

**Approved constraint / boundary:** A rolling registered-user allowance and durable reservation/accounting are approved. Counts, tokens, window length and limits are TBD.

**Option A — Token budget with a visible approximate remaining allowance.** Tracks resource use more closely, but tokenizer/provider accounting and user comprehension need work.

**Option B — Request allowance with bounded input/output sizes.** Easy to understand, but requests can vary greatly in actual resource use.

**Option C — Request allowance plus a token/resource ceiling.** Balances simple UX and cost containment; adds two explicit admission checks.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Conditional | Fits | Conditional |
| No-extra-budget fit | Conditional | Conditional | Conditional |
| External rights | Verify | Verify | Verify |
| Security / privacy | Strong | Strong | Strong |
| Product / UX value | Strong | Strong | Strong |
| Delivery feasibility | Unknown | Mixed | Mixed |
| Evidence integrity | Mixed | Mixed | Strong |
| Maintainability | Strong | Strong | Strong |

**Proposed best fit: C.** C is the best provisional structure; window length and counts must follow measured capacity, not arbitrary promises.

**Evidence / closure requirements:** Team chooses rolling-window duration, allowance, reservation rule, actual-charge policy and uncertain-attempt reconciliation using model measurements.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### M08 — How much authorized history and product context should one answer include?

**Status:** Team + model research · **Trace:** D5; ASK02–03; P10

**Approved constraint / boundary:** Use of profile/scans/purchases/ratings is automatic within the assistant, but context is bounded and read-only.

**Option A — Task-relevant recent/selected records within an explicit context budget.** Minimizes irrelevant data while supporting contextual product/comparison actions.

**Option B — User-selected records only.** Maximum explicit control, but changes the approved automatic-context experience unless offered as an extra mode.

**Option C — Broad bounded summary of history plus selected products.** Helpful for general recommendations, but summary accuracy and relevance need evaluation.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Conditional | Conditional |
| No-extra-budget fit | Conditional | Conditional | Conditional |
| External rights | Verify | No new external rights | Verify |
| Security / privacy | Strong | Strong | Mixed |
| Product / UX value | Strong | Strong | Strong |
| Delivery feasibility | Mixed | Mixed | Mixed |
| Evidence integrity | Strong | Mixed | Mixed |
| Maintainability | Strong | Mixed | Mixed |

**Proposed best fit: A.** A is the strongest default. The UI can explain the categories used without asking for a new permission on every message.

**Evidence / closure requirements:** Team maximum product count, record/character/token budgets, age of context, source precedence and disclosure wording; no raw full-history dump.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### M09 — What should the assistant do when evidence does not support an answer?

**Status:** AM + team · **Trace:** ASK08; NFR10; S01

**Approved constraint / boundary:** Unknown facts, source contradictions and unsupported medical conclusions must not be invented.

**Option A — Abstain on unsupported claims and explain known facts with citations.** Preserves trust and makes the limitation actionable without fabricating certainty.

**Option B — Ask a clarifying question when missing label or product context can resolve it.** Useful when the user can supply the missing information; not a substitute for absent scientific evidence.

**Option C — Return a structured facts-only response for low-confidence generations.** Reduces generative risk but may be less conversational.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Fits | Fits |
| No-extra-budget fit | Conditional | Conditional | Conditional |
| External rights | Verify | Verify | Verify |
| Security / privacy | Strong | Strong | Strong |
| Product / UX value | Strong | Strong | Strong |
| Delivery feasibility | Mixed | Mixed | Strong |
| Evidence integrity | Strong | Mixed | Strong |
| Maintainability | Strong | Mixed | Mixed |

**Proposed best fit: A.** A is the core behavior; B and C are compatible tactics, so the team may adopt them within the same abstention policy.

**Evidence / closure requirements:** Evaluation examples for unknown ingredients, conflicting sources, prompt injection, uncited claims and requests outside the nonmedical scope.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### M10 — How should server resources be divided between OCR, recommendations and chat?

**Status:** Team + deployment research · **Trace:** F3; NFR04–05; M05

**Approved constraint / boundary:** Separate workload queues are approved. No hardware, concurrency, GPU or model footprint has been validated.

**Option A — Measured per-workload concurrency caps and priority budgets.** Contains resource contention while preserving the existing queue separation.

**Option B — One heavy inference worker at a time for the demo.** Simple and predictable, but long chat jobs can delay other heavy work without explicit scheduling.

**Option C — Separate model-serving process with bounded callers.** Can centralize model memory, but adds protocol/health and fairness complexity on the same server.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Fits | Conditional |
| No-extra-budget fit | Conditional | Conditional | Conditional |
| External rights | Verify | Verify | Verify |
| Security / privacy | Strong | Strong | Strong |
| Product / UX value | Strong | Strong | Strong |
| Delivery feasibility | Mixed | Strong | Unknown |
| Evidence integrity | Strong | Mixed | Mixed |
| Maintainability | Strong | Mixed | Strong |

**Proposed best fit: A.** A is the best operating policy; B may be the measured initial setting and C a later topology choice.

**Evidence / closure requirements:** CPU/RAM/disk/model benchmarks, representative job durations and peak demo load; choose numeric caps only after measurement.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

## Operations, contracts and security tooling

### O01 — What is the demonstrator deployment topology on the existing server?

**Status:** Team + deployment research · **Trace:** F3; NFR05–08

**Approved constraint / boundary:** API, workers, relay and scheduler are separately runnable; two logical PostgreSQL databases, two Redis roles and RabbitMQ remain approved.

**Option A — Single host with isolated service processes/containers and private networks.** Fits the budget and exposes useful distributed-work behavior; it is not host-level high availability.

**Option B — Single host managed directly by service units with separate OS users.** Less container overhead, but isolation and reproducibility require careful service configuration.

**Option C — Multiple existing no-extra-cost hosts if genuinely available.** Could improve separation, but adds networking/operations and cannot assume free additional capacity.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Fits | Conditional |
| No-extra-budget fit | Conditional | Conditional | Conditional |
| External rights | Verify | Verify | Verify |
| Security / privacy | Strong | Strong | Strong |
| Product / UX value | Strong | Strong | Strong |
| Delivery feasibility | Mixed | Mixed | Unknown |
| Evidence integrity | Strong | Mixed | Mixed |
| Maintainability | Strong | Strong | Strong |

**Proposed best fit: A.** A is a provisional fit; choose containers versus service units based on measured memory and team operations competence.

**Evidence / closure requirements:** Server specification, root access, storage, permitted runtime and service inventory; record single-host residual risks.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### O02 — Which gateway and TLS automation tools fit the server?

**Status:** Team + compatibility research · **Trace:** F3; NFR01; NFR07

**Approved constraint / boundary:** Only the public gateway exposes HTTPS; database, broker, cache and internal files remain private. QUERY and SSE must work end to end.

**Option A — Eligible open-source gateway with automatic certificate renewal.** Reduces renewal mistakes but must support the required request methods, limits and SSE behavior.

**Option B — Eligible open-source reverse proxy with separate certificate automation.** More explicit components and operational steps; can fit familiar server tooling.

| Criterion | A | B |
| --- | --- | --- |
| Approved constraints | Fits | Fits |
| No-extra-budget fit | Conditional | Conditional |
| External rights | Verify | Verify |
| Security / privacy | Strong | Strong |
| Product / UX value | Strong | Strong |
| Delivery feasibility | Mixed | Mixed |
| Evidence integrity | Strong | Mixed |
| Maintainability | Strong | Strong |

**Proposed best fit: A.** A is a useful default if compatibility is proven. No gateway/version is silently selected by this pack.

**Evidence / closure requirements:** Rights/version review; TLS renewal drill, QUERY pass-through, no SSE buffering, body/time limits, trusted forwarding and restricted admin endpoints.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### O03 — Where are accepted private images and other binary artifacts stored?

**Status:** Team + capacity research · **Trace:** B5; NFR01–03; NFR06

**Approved constraint / boundary:** Files are private and ownership-checked; upload staging is distinct from durable processing acceptance. Accepted-file references must survive backup/restore coherently.

**Option A — Private local filesystem behind an application storage interface.** Smallest single-host footprint; backup, atomic finalization and disk bounds need explicit design.

**Option B — Self-hosted open-source object storage on the same server.** Richer object API but additional service/memory and license review; does not create independent durability by itself.

| Criterion | A | B |
| --- | --- | --- |
| Approved constraints | Fits | Conditional |
| No-extra-budget fit | Conditional | Conditional |
| External rights | No new external rights | Verify |
| Security / privacy | Strong | Strong |
| Product / UX value | Strong | Strong |
| Delivery feasibility | Mixed | Unknown |
| Evidence integrity | Strong | Mixed |
| Maintainability | Strong | Strong |

**Proposed best fit: A.** A best fits the initial budget and host model, conditional on permissions, lifecycle and recovery tests.

**Evidence / closure requirements:** Image-size/capacity measurements, scanner isolation, storage permissions, acceptance ordering and backup consistency procedure.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### O04 — What backup destination and recovery objectives are feasible without extra spend?

**Status:** Team + deployment research · **Trace:** NFR06; T10

**Approved constraint / boundary:** Restore must reconcile both databases, accepted files, keys/config and the independent security journal. RPO/RTO and backup periods are not approved.

**Option A — Use an existing independently controlled backup destination with tested encrypted copies.** Best chance of surviving host loss, but availability, rights and capacity must be demonstrated.

**Option B — Host-local backups for database/operator-error recovery only.** Can fit the server budget but cannot support a claim of recovery after complete host loss.

**Option C — Explicitly narrow demo recovery claims until an independent destination exists.** Honest limitation and lower assumptions, but leaves an acknowledged product-readiness gap.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Conditional | Fits | Fits |
| No-extra-budget fit | Conditional | Conditional | Fits |
| External rights | Verify | No new external rights | No new external rights |
| Security / privacy | Strong | Mixed | Strong |
| Product / UX value | Strong | Strong | Strong |
| Delivery feasibility | Unknown | Strong | Strong |
| Evidence integrity | Mixed | Mixed | Strong |
| Maintainability | Strong | Mixed | Mixed |

**Proposed best fit: A.** A is preferred only if an existing destination is real. Otherwise combine B with the explicit limitation in C; do not invent zero-loss recovery.

**Evidence / closure requirements:** Destination ownership/capacity, encrypted transfer/key recovery, measured restore drill and chosen RPO/RTO/backup schedule/retention.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### O05 — How are secrets, key rotation and security-journal checkpoints operated?

**Status:** Team + deployment research · **Trace:** NFR01; NFR06; T03; T10

**Approved constraint / boundary:** Purpose-separated keyrings, no secrets in logs/DB payloads, and a protected append-only HMAC-chained server journal are locked. Trusted checkpoints are required to detect truncation.

**Option A — Protected key/config files with documented rotation and independently preserved checkpoints.** Smallest tool footprint; separation and backup procedures require disciplined operations.

**Option B — Eligible self-hosted secret manager plus the existing journal/checkpoint protocol.** Improves centralized access controls but adds a critical service and resource/restore burden.

| Criterion | A | B |
| --- | --- | --- |
| Approved constraints | Fits | Conditional |
| No-extra-budget fit | Conditional | Conditional |
| External rights | No new external rights | Verify |
| Security / privacy | Strong | Strong |
| Product / UX value | Strong | Strong |
| Delivery feasibility | Mixed | Unknown |
| Evidence integrity | Strong | Mixed |
| Maintainability | Strong | Strong |

**Proposed best fit: A.** A is the best initial fit if permissions and recovery are validated. Neither option makes a root-compromised host trustworthy.

**Evidence / closure requirements:** Team key custody, overlap/retirement rules, checkpoint destination, journal segment/flush limits and proof that recovery fails closed when authority is uncertain.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### O06 — Which Redis release and license path meets the open-source requirement?

**Status:** Team + license research · **Trace:** G4; BR08; NFR11

**Approved constraint / boundary:** Redis caching and rate limiting are approved. Edition/version/license are not pinned; source-available terms are not automatically open source.

**Option A — Supported Redis release under an eligible open-source license, with obligations reviewed.** Preserves the technology choice if the exact license and redistribution model are compatible.

**Option B — Defer version approval until rights/support review is complete.** Avoids choosing an ineligible edition, but blocks a reproducible environment baseline.

**Option C — Use an old release only because its license seems simpler.** Cannot justify unreviewed maintenance/security exposure; no old version is recommended on that basis.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Conditional | Fits | Conditional |
| No-extra-budget fit | Conditional | Fits | Conditional |
| External rights | Verify | No new external rights | Verify |
| Security / privacy | Strong | Strong | Risk |
| Product / UX value | Strong | Mixed | Strong |
| Delivery feasibility | Unknown | Unknown | Risk |
| Evidence integrity | Mixed | Mixed | Risk |
| Maintainability | Strong | Mixed | Weak |

**Proposed best fit: A.** A is the intended outcome, not blanket approval of every Redis edition. Current Redis licensing documentation distinguishes open-source and source-available paths.

**Evidence / closure requirements:** Exact release/support status, chosen license text, plugins/client licenses and applicable distribution obligations; source X04.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### O07 — How will dependency/runtime versions and validator/type tooling be pinned?

**Status:** Team + compatibility research · **Trace:** NFR07; NFR11

**Approved constraint / boundary:** TypeScript, Kysely/pg, Argon2id, Ajv with JSON Schema 2020-12 and strict validation are approved; exact versions, format plugin and type-generation tool are TBD.

**Option A — Pinned supported versions and generated types from one reviewed schema source.** Reduces drift, conditional on reliable QUERY/OpenAPI tooling and generated-code checks.

**Option B — Pinned versions with hand-maintained DTO types checked against schemas.** Less generator dependency, but requires meaningful compile/runtime contract consistency checks.

**Option C — Floating latest versions with manually repaired incompatibilities.** Easy initial setup, but not a reproducible security or assessment baseline.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Fits | Conditional |
| No-extra-budget fit | Conditional | Conditional | Conditional |
| External rights | Verify | Verify | Verify |
| Security / privacy | Strong | Strong | Mixed |
| Product / UX value | Strong | Strong | Mixed |
| Delivery feasibility | Mixed | Mixed | Risk |
| Evidence integrity | Strong | Mixed | Risk |
| Maintainability | Strong | Strong | Weak |

**Proposed best fit: A.** A is best if the generator actually supports the chosen contract dialect; otherwise B is a valid documented fallback.

**Evidence / closure requirements:** Compatibility matrix for Node/Express/pg/Ajv/formats/OpenAPI/AsyncAPI/mobile clients, exact licenses and reproducible lockfiles.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### O08 — What happens if the new QUERY HTTP method is unsupported by a required tool?

**Status:** Team + compatibility research · **Trace:** F3; NFR07

**Approved constraint / boundary:** Bounded read-only QUERY is approved; safe/idempotent semantics and no inference/jobs remain fixed. Implementation compatibility is unverified.

**Option A — Keep QUERY canonical and add a documented non-cacheable POST query fallback if required.** Preserves intent while allowing incompatible clients; fallback needs distinct route semantics and contract coverage.

**Option B — Require verified QUERY support end to end before that client ships.** Simplest protocol surface, but may constrain package/gateway choices.

**Option C — Formally replace QUERY with POST for affected read operations.** Pragmatic if incompatibility is unavoidable, but changes an approved design and needs explicit approval.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Conditional | Fits | Conditional |
| No-extra-budget fit | Conditional | Conditional | Conditional |
| External rights | No new external rights | Verify | No new external rights |
| Security / privacy | Strong | Strong | Strong |
| Product / UX value | Strong | Strong | Mixed |
| Delivery feasibility | Mixed | Mixed | Strong |
| Evidence integrity | Mixed | Strong | Mixed |
| Maintainability | Strong | Strong | Mixed |

**Proposed best fit: B.** B is the best first step. A is a conditional change proposal only after a documented compatibility failure, never an assumption of support.

**Evidence / closure requirements:** Runnable probe through actual gateway, Express, generated contracts and Flutter client; QUERY RFC X05 does not establish library support.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### O09 — How are numeric request, job and connection bounds calibrated?

**Status:** Team + capacity research · **Trace:** B4; F3; NFR04–05

**Approved constraint / boundary:** Resources must be bounded and overload explicit. Existing 2-photo/2-product, three-retry and session durations are already locked and are not reopened.

**Option A — Measured workload-specific policy matrix with conservative starting limits.** Defines body/image dimensions, timeouts, leases, concurrency, outbox capacity, SSE buffers/replay and graceful-drain deadlines.

**Option B — One uniform request/job timeout and shared global capacity cap.** Simple, but image work, chat, email and SSE have incompatible timing needs.

| Criterion | A | B |
| --- | --- | --- |
| Approved constraints | Fits | Fits |
| No-extra-budget fit | Conditional | Fits |
| External rights | No new external rights | No new external rights |
| Security / privacy | Strong | Mixed |
| Product / UX value | Strong | Mixed |
| Delivery feasibility | Mixed | Mixed |
| Evidence integrity | Strong | Risk |
| Maintainability | Strong | Mixed |

**Proposed best fit: A.** A is the best method; choose actual values from representative load and failure scenarios, not a universal guessed number.

**Evidence / closure requirements:** Capacity report and explicit rows for every resource, including decoder memory/CPU/output limits, event retention/recovery and limiter/cache memory policy.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### O10 — How much observability and alerting is needed for the demonstrator?

**Status:** Team + capacity/privacy research · **Trace:** NFR09; NFR12

**Approved constraint / boundary:** Pino and prom-client/Prometheus are conditionally accepted; logs exclude secrets/content and metrics avoid user/product/operation identifiers.

**Option A — Local bounded logs/metrics with a small actionable dashboard and tested alerts.** Demonstrates operations while keeping cardinality, retention and memory under control.

**Option B — Local logs and metrics only, with a documented manual review procedure.** Lower overhead, but failures may go unnoticed between reviews.

**Option C — Add tracing and a full self-hosted observability stack.** Richer diagnosis, but significant capacity, privacy and dependency overhead is unverified.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Fits | Conditional |
| No-extra-budget fit | Conditional | Conditional | Conditional |
| External rights | Verify | Verify | Verify |
| Security / privacy | Strong | Mixed | Mixed |
| Product / UX value | Strong | Strong | Mixed |
| Delivery feasibility | Mixed | Strong | Risk |
| Evidence integrity | Strong | Mixed | Mixed |
| Maintainability | Strong | Mixed | Strong |

**Proposed best fit: A.** A best fits the project. Dashboard tool, retention periods and alert thresholds remain pending rights/capacity review.

**Evidence / closure requirements:** Server overhead measurements, sanitized sample output, log/metric retention, alert destinations and an outage drill; no paid cloud dependency.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### O11 — How are cache eviction and rate-limiter state protected from each other?

**Status:** Team + capacity research · **Trace:** NFR03; NFR05; NFR09

**Approved constraint / boundary:** Separate Redis instances for shared eligible catalogue cache and abuse limiting are approved; durable user usage/accounting stays in AppDB.

**Option A — Separate memory/eviction/persistence policies with conservative limiter recovery.** Cache can evict; limiter loss must not silently grant unlimited access.

**Option B — Treat both stores as disposable but block protected admission until limiter recovery.** Simple safety boundary, but may create avoidable downtime after restart.

| Criterion | A | B |
| --- | --- | --- |
| Approved constraints | Fits | Fits |
| No-extra-budget fit | Conditional | Conditional |
| External rights | Verify | Verify |
| Security / privacy | Strong | Mixed |
| Product / UX value | Strong | Strong |
| Delivery feasibility | Mixed | Mixed |
| Evidence integrity | Strong | Mixed |
| Maintainability | Strong | Strong |

**Proposed best fit: A.** A best supports availability and abuse containment. Actual TTLs, memory limits and limiter restart policy remain measured decisions.

**Evidence / closure requirements:** Memory/load benchmarks, failover/restart scenarios, cache staleness tests and exact fail-closed recovery behavior.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### O12 — What event-journal retention and SSE recovery policy is needed?

**Status:** Team + capacity/privacy research · **Trace:** F3; NFR03–05

**Approved constraint / boundary:** Owner/realm-bound durable sequence cursors, checkpoint/snapshot recovery and revision deduplication are approved. Replay bounds and cursor expiry are not.

**Option A — Bounded replay with explicit expired-cursor bootstrap recovery.** Supports reconnects without indefinite event storage; retains authoritative state separately.

**Option B — Longer replay history for most mobile absences.** Fewer full bootstraps, but greater storage/privacy footprint and recovery complexity.

| Criterion | A | B |
| --- | --- | --- |
| Approved constraints | Fits | Fits |
| No-extra-budget fit | Fits | Conditional |
| External rights | No new external rights | No new external rights |
| Security / privacy | Strong | Mixed |
| Product / UX value | Strong | Strong |
| Delivery feasibility | Mixed | Mixed |
| Evidence integrity | Strong | Mixed |
| Maintainability | Strong | Mixed |

**Proposed best fit: A.** A is the best baseline; replay period, per-connection buffer and reconnect backoff need measured settings and retention review.

**Evidence / closure requirements:** Team typical offline/reconnect scenarios, event volume, snapshot consistency tests and safe behavior for expired/foreign cursors.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

## Evaluation, acceptance and final preparation

### V01 — Which products and label examples form the fixed evaluation set?

**Status:** AM + team · **Trace:** G2; BR06; NFR10

**Approved constraint / boundary:** Both core groups, OCR accuracy and representative regional data need evidence; the demo catalogue is bounded.

**Option A — Versioned representative set with held-out labels and known difficult cases.** Supports repeatable OCR, matching, scoring and UX evaluation without selecting only easy examples.

**Option B — Convenience samples collected during development.** Easy to start, but biased selection and repeated exposure can inflate performance.

**Option C — Public benchmark plus a separate local-market sample.** Provides external comparison if rights fit, but categories/scripts may not match local products.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Fits | Conditional |
| No-extra-budget fit | Conditional | Conditional | Conditional |
| External rights | Verify | Verify | Verify |
| Security / privacy | Strong | Mixed | Strong |
| Product / UX value | Strong | Strong | Strong |
| Delivery feasibility | Mixed | Mixed | Mixed |
| Evidence integrity | Strong | Risk | Strong |
| Maintainability | Strong | Weak | Strong |

**Proposed best fit: A.** A is the best core set; C can complement it. Size and composition must follow rights and category coverage, not an invented record count.

**Evidence / closure requirements:** AM permitted labels/records, data version, ground truth adjudication and held-out split with category/language/error-case coverage.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### V02 — How is OCR and product-association success measured?

**Status:** AM + team · **Trace:** B1–B3; SCN01–03; BR06

**Approved constraint / boundary:** Two products must remain separate; uncertain fields need confirmation and partial success is independently useful.

**Option A — Field-level extraction and association metrics with high-importance error analysis.** Measures ingredient/nutrition correctness and cross-product contamination, not only readable text.

**Option B — Character/word error rate as the main metric.** Useful diagnostic, but can hide severe ingredient substitutions or wrong-product association.

**Option C — Task completion plus user correction burden.** Captures usability, but needs accuracy metrics alongside it to avoid rewarding fast wrong results.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Fits | Fits |
| No-extra-budget fit | Conditional | Conditional | Conditional |
| External rights | Verify | Verify | Verify |
| Security / privacy | Strong | Strong | Strong |
| Product / UX value | Strong | Strong | Strong |
| Delivery feasibility | Mixed | Strong | Mixed |
| Evidence integrity | Strong | Risk | Mixed |
| Maintainability | Strong | Mixed | Mixed |

**Proposed best fit: A.** A is the best primary acceptance evidence, with B and C as complementary measures.

**Evidence / closure requirements:** Held-out labeled images, ground truth review, thresholds per relevant field and explicit acceptable handling of unreadable/ambiguous labels.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### V03 — How is recommendation quality demonstrated against a baseline?

**Status:** Team + research · **Trace:** G3; BR06; DISC07

**Approved constraint / boundary:** Real trainable ML must be compared with an honest baseline without overriding eligibility. Synthetic data alone cannot prove real-user value.

**Option A — Held-out ranking metrics plus hard-eligibility violation checks.** Separates relevance from constraint correctness and allows meaningful baseline comparison.

**Option B — Small structured user study with blind baseline/model comparisons.** Adds practical value evidence, but participant permissions and sample limitations must be explicit.

**Option C — Training accuracy or attractive examples only.** Easy to show, but does not establish generalization or recommendation improvement.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Conditional | Conditional |
| No-extra-budget fit | Conditional | Conditional | Conditional |
| External rights | Verify | Verify | No new external rights |
| Security / privacy | Strong | Strong | Mixed |
| Product / UX value | Strong | Strong | Strong |
| Delivery feasibility | Mixed | Unknown | Risk |
| Evidence integrity | Strong | Mixed | Risk |
| Maintainability | Strong | Strong | Weak |

**Proposed best fit: A.** A is the core method; B can supplement it if approved and feasible. Report limits instead of asserting market-level validation.

**Evidence / closure requirements:** Dataset rights, leakage-resistant splits, selected ranking metrics, relevance labels and predeclared acceptance targets after pilot measurement.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### V04 — How is Ask Shufia evaluated for grounding and abuse resistance?

**Status:** AM + team · **Trace:** ASK04; ASK08; BR06; T08

**Approved constraint / boundary:** The proposal promises citation correctness and abstention evaluation; assistant business access stays read-only.

**Option A — Versioned answer set with claim/citation/abstention and injection tests.** Directly checks supported answers, invented claims and cross-user leakage attempts.

**Option B — Human review of a small representative conversation set.** Useful qualitative evidence, but less repeatable unless a rubric and cases are recorded.

**Option C — Automatic model-as-judge scoring alone.** Scalable, but judge errors, model rights and additional inference cost undermine sole reliance.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Fits | Conditional |
| No-extra-budget fit | Conditional | Conditional | Conditional |
| External rights | Verify | Verify | Verify |
| Security / privacy | Strong | Strong | Mixed |
| Product / UX value | Strong | Strong | Mixed |
| Delivery feasibility | Mixed | Mixed | Unknown |
| Evidence integrity | Strong | Mixed | Risk |
| Maintainability | Strong | Mixed | Mixed |

**Proposed best fit: A.** A is the strongest baseline; use human adjudication for ambiguous scientific claims rather than assuming a judge model is authoritative.

**Evidence / closure requirements:** Team rubric and thresholds; AM sources/model access; negative cases for prompt injection, uncited medical claims, missing facts and ownership boundaries.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### V05 — What evidence closes the security, durability and recovery requirements?

**Status:** Team · **Trace:** NFR01–03; NFR06; T01–T11

**Approved constraint / boundary:** Threat controls are designed, not tested. At-least-once delivery, duplicate suppression, cancellation races and restore invalidation require proof.

**Option A — Threat-to-test matrix plus failure-injection and restore demonstrations.** Shows observable behavior for authorization, retries, accounting, journal authority and stale credentials.

**Option B — Static design review and dependency scans only.** Useful but cannot demonstrate race handling, broker redelivery or actual restoration.

**Option C — Penetration testing alone.** Can find vulnerabilities, but does not replace correctness or recovery evidence.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Fits | Conditional |
| No-extra-budget fit | Conditional | Fits | Conditional |
| External rights | No new external rights | No new external rights | Verify |
| Security / privacy | Strong | Strong | Strong |
| Product / UX value | Strong | Mixed | Strong |
| Delivery feasibility | Mixed | Strong | Unknown |
| Evidence integrity | Strong | Risk | Mixed |
| Maintainability | Strong | Mixed | Mixed |

**Proposed best fit: A.** A best proves the architecture. Include targeted manual/security review and dependency checks within it.

**Evidence / closure requirements:** Test evidence for T01–T11, no-secret outputs, duplicate/race scenarios, unauthorized cross-realm requests and a measured restore drill with known limits.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### V06 — Which accessibility and usability criteria define an acceptable mobile demo?

**Status:** Team; Flutter TBD · **Trace:** NFR04; NFR08; G2

**Approved constraint / boundary:** UI/UX is a project objective; English Android is core, Arabic interface optional. Numeric accessibility targets and exact mobile patterns are not locked.

**Option A — Task-based checklist with large text, contrast, screen reader and error recovery checks.** Demonstrates usable core flows and accessible meaning without relying on color alone.

**Option B — Visual polish review and informal teammate testing.** Quick feedback but weak evidence for assistive use or first-time onboarding.

**Option C — Broader external usability study.** More representative insight, but recruiting, permissions and scope need approval.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Fits | Conditional |
| No-extra-budget fit | Conditional | Fits | Conditional |
| External rights | Verify | No new external rights | Verify |
| Security / privacy | Strong | Mixed | Strong |
| Product / UX value | Strong | Mixed | Strong |
| Delivery feasibility | Mixed | Mixed | Unknown |
| Evidence integrity | Strong | Risk | Mixed |
| Maintainability | Strong | Mixed | Strong |

**Proposed best fit: A.** A is the best baseline, with B as routine iteration rather than the only evaluation.

**Evidence / closure requirements:** Team measurable pass criteria and core tasks: guest scan, allergy conflict, partial result, compare, Ask Shufia, offline queue and fresh verification.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### V07 — What evidence distinguishes a working demonstration from market-launch readiness?

**Status:** Team · **Trace:** G2; BR09; NFR12

**Approved constraint / boundary:** Installable demonstration builds are sufficient initially; app-store distribution, real-market launch and legal readiness are later work.

**Option A — Separate demo acceptance checklist from a launch-readiness gap register.** Allows honest completion evidence without claiming store approval, production scale or settled legal policy.

**Option B — One combined “ready” checklist.** Shorter paperwork but risks confusing a successful advisor demo with permission for public launch.

| Criterion | A | B |
| --- | --- | --- |
| Approved constraints | Fits | Conditional |
| No-extra-budget fit | Fits | Conditional |
| External rights | No new external rights | No new external rights |
| Security / privacy | Strong | Mixed |
| Product / UX value | Strong | Strong |
| Delivery feasibility | Strong | Mixed |
| Evidence integrity | Strong | Risk |
| Maintainability | Strong | Weak |

**Proposed best fit: A.** A is the best fit and does not introduce app-store work into the core demonstration scope.

**Evidence / closure requirements:** Team signed demonstration checklist, known limitations and separate launch gates; no unsupported “safe/compliant/production-ready” labels.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

### V08 — How should physical schemas, pseudocode and code structure be frozen after the meeting?

**Status:** Team + AM · **Trace:** G4; BR09; NFR08

**Approved constraint / boundary:** Approved architecture is retained; AM-dependent detailed fields remain deferred and no implementation has been delivered in this design discussion.

**Option A — Freeze stable runtime/identity contracts and keep catalogue/ML extensions conditional.** Enables precise database and pseudocode design while clearly isolating research-dependent sections.

**Option B — Wait for all research before refining any physical design.** Avoids some rework but unnecessarily blocks stable approved areas.

**Option C — Finalize all schemas now with guessed source fields.** Fast-looking progress but violates the explicit AM dependency deferral and creates false certainty.

| Criterion | A | B | C |
| --- | --- | --- | --- |
| Approved constraints | Fits | Fits | Conflicts |
| No-extra-budget fit | Fits | Fits | Fits |
| External rights | No new external rights | No new external rights | No new external rights |
| Security / privacy | Strong | Strong | Risk |
| Product / UX value | Strong | Mixed | Mixed |
| Delivery feasibility | Mixed | Strong | Risk |
| Evidence integrity | Strong | Strong | Risk |
| Maintainability | Strong | Mixed | Weak |

**Proposed best fit: A.** A best advances the specs without reopening approved backend structure or inventing scientific fields.

**Evidence / closure requirements:** Team module-owned table/API/event index, state-machine review and explicit pending extension points tied to AM findings.

**Decision record:** Outcome (open/conditional/approved/deferred/rejected): ____ · Adopted option(s): ____ · Rationale: ____ · Evidence reference: ____ · Accountable owner: ____ · Conditions / affected documents: ____

## Original A–G review crosswalk

Resolved core means the behavioral decision is already approved; it is not a new vote. Partial means only the residual details listed in the linked cards remain open.

| Item | State | Approved versus remaining | Decision cards |
| --- | --- | --- | --- |
| A1 | Partial | Numerical score and distinct dimensions approved; method, scale, nutrition and claim depth open. | S01,S03,S04,S05,S07 |
| A2 | Partial | Private provisional data and abstention principle approved; completeness threshold open. | S06,D12 |
| A3 | Partial | Unanswered is not clearance; discovery eligibility while unknown open. | S09,M02 |
| A4 | Partial | AND/no silent weakening approved; typed hard/soft semantics and contradictions open. | S08,I04 |
| A5 | Partial | Private corrections and immutable history approved; source/formulation/canonical mappings open. | D02,D03,D04,D05,D12 |
| A6 | Partial | Same-group comparison and separated score/compatibility approved; precedence and favorable-choice policy open. | D06,S10,U04 |
| B1 | Partial | Staged acceptance, extraction and uncertainty handling approved; engine, confirmation threshold and minimization open. | D07,D08,U12,V02 |
| B2 | Partial | One photo/parent and up to two product items approved; cross-photo/front-back association open. | D09,D10 |
| B3 | Resolved core | Show only the successful product result immediately; no forced correction of failed sibling. Exact screen presentation deferred. | U04,U07 |
| B4 | Partial | Initial plus three transient attempts per product and new-work manual retry approved; timing/caps open. | D11,O09 |
| B5 | Partial | Confirmed acceptance releases slot; accepted work survives local 24-hour expiry. Device time anomaly behavior open. | U09,O03 |
| B6 | Partial | Reject a third pending photo and preserve independent items; region selection, unreadable and queue recovery UX open. | D10,U07 |
| C1 | Partial | Pseudonymous trial, registered-only chat/feedback approved; guest discovery, stored fields and budgets open. | I01,O09 |
| C2 | Partial | Explicit declare/remove/unanswered conflict gate approved; normalization and non-allergy contradiction rules open. | D05,S08,I04 |
| C3 | Partial | Atomic proof-bound import and resumable gate approved; pre-start decline versus active-workflow abort needs decision. | I03 |
| C4 | Partial | Guest secret ownership, retirement and no silent cross-owner transfer approved; recovery/retention/deletion open. | I02,P05,P06 |
| C5 | Partial | No email-only linking and separate device sessions approved; detailed link/unlink/provider freshness open. | I05,I06,I07 |
| D1 | Partial | Two same-group slots/versioned runs approved; slot persistence and mobile selection open. | D06,U06 |
| D2 | Partial | Dated pinned snapshots/stale flags and no automatic inference approved; mobile old/new display and withdrawal policy open. | U05,S11 |
| D3 | Partial | Current review revisions/formulation references approved; canonical-link collisions and aggregation open. | D12,F04,F09 |
| D4 | Partial | Dated repeated purchases, optional feedback without purchase and logical correction approved; date/default/use semantics open. | F05,F06 |
| D5 | Partial | Authorized automatic personal context, registered read-only access, cancellation and saved answers approved; budgets/retrieval/evaluation open. | P10,M05,M06,M07,M08,M09,V04 |
| E1 | Partial | Eligible local 18:00/21:00 reminders within 24 hours approved; aggregation/timezone/clock dedup behavior open. | U08,U09 |
| E2 | Partial | One reminder per scan item and disable control approved; timing/expiry and repeated-scan bundling open. | F07,F08 |
| E3 | Partial | Owner/device-bound delivery and separate optional purchase controls approved; full settings/background UX open. | U10 |
| F1 | Partial | Separate staff realm, roles, independent review, bootstrap and simpler recovery approved; platform/libraries/analytics permission/numeric bounds open. | G03,S02,I07,I08,I09,I10,I11,P11 |
| F2 | Open | Private profile boundary approved; aggregate report policy, geographic granularity, acquisition source and denominator remain undecided. | P02,P03,P09,P11 |
| F3 | Partial | Durable queued work, RabbitMQ and scoped SSE approved; compatibility, capacities and retention bounds open. | O01,O02,O08,O09,O12,M10 |
| G1 | Open | No blanket resolution of country/age/privacy/retention/external AI or training policy; functional context use is not a legal conclusion. | P01,P04,P05,P06,P07,P08,P10 |
| G2 | Partial | Android/English core, Arabic UI optional, both product groups bounded; exact coverage/edge categories/label languages open. | G01,G02,G03,G04,V01,V06,V07 |
| G3 | Open | Optional registered feedback and real ML approved; public reputation, eligible training data and evaluation design open. | F01,F02,F03,F09,M01,M02,M03,M04,V03 |
| G4 | Action required | Latest approvals govern; stale drafts still need a reconciliation map before any separately authorized repository update. | G05,G06,G07,G08,G09,G10,O06,O07,V08 |

## Scope of the official specification set

Carry accepted outcomes into the BRD; PRD and acceptance criteria; architecture/design and DDD boundaries; database ERD/data dictionary/migrations; API/event contracts; state machines and pseudocode; frontend/backend structure; threat model/security plans; ML evaluation; operations/recovery; privacy/legal drafts and traceability matrix. Research-dependent sections stay explicitly conditional.

## Meeting completion checks

- No approved decision is silently reopened or replaced.
- Every accepted or conditional choice has a rationale, evidence reference and accountable owner.
- Every hold names the missing evidence; AM-dependent choices remain held when his research is absent.
- Numerical targets are either supported or remain TBD.
- No legal compliance, safety, scientific validity, capacity or testing claim is made without evidence.
- Latest chat decisions are mapped to stale documents for a later separately authorized update.
- No GitHub writes, pushes, merges or sync occur from this preparation.

## Source register and limits

**SRC1 — Submitted Shufia Senior Study Proposal.** Local attachment reviewed; Android, English, both groups, integration, trained ML and evaluation commitments. Student IDs excluded.

**SRC2 — Decision Register v0.3, 1 December 2026, current saved version 9.** Historical source; D01–D40 reconciled with later chat approvals/deferrals. [Source](https://chatgpt.com/library?file_id=libfile_c4b05bd609e081918025585b59de2612&account_id=personal)

**SRC3 — Team Meeting Agenda v0.3, 1 December 2026, current saved version 4.** Historical meeting topics; not proof of later decisions. [Source](https://chatgpt.com/library?file_id=libfile_0c604d2712e881919e3d033e28fbd970&account_id=personal)

**SRC4 — Feature Consistency Review v0.3, 1 December 2026, version 1.** Original A–G inventory of 32 items; all cross-referenced here. [Source](https://chatgpt.com/library?file_id=libfile_9119a346d7348191ab50eca3ed1c3fd7&account_id=personal)

**SRC5 — Architecture Blueprint v0.3, 3 December 2026.** Historical architecture; older single-database/dispatch assumptions superseded by later approvals. [Source](https://chatgpt.com/library?file_id=libfile_ea942651af7c819189988ae23673e1f1&account_id=personal)

**SRC6 — Explicit approvals and deferrals in this conversation, through 8 December 2026.** Primary authority for subsequent design decisions. No invented decision message IDs; older source IDs are retained only where they exist.

**X01 — Flutter official architecture guide.** Supports adaptable UI/data layers, views/view models/repositories/services and optional domain use cases; it does not mandate a library. [Source](https://docs.flutter.dev/app-architecture/guide)

**X02 — Riverpod repository license.** MIT license page inspected. Exact selected version/transitive dependencies still require admission review. BLoC license retrieval was unsuccessful; it is not marked cleared. [Source](https://github.com/rrousselGit/riverpod/blob/master/LICENSE)

**X03 — Android: Define work requests.** Background work is constrained and scheduled by the platform; configured timing is not a promise of exact delivery. Plugin compatibility still needs testing. [Source](https://developer.android.com/develop/background-work/background-tasks/persistent/getting-started/define-work)

**X04 — Redis official licensing overview.** Distinguishes open-source and source-available licensing across release lines; exact version and applicable obligations require review. [Source](https://redis.io/legal/licenses/)

**X05 — RFC 10008: The HTTP QUERY Method.** Defines QUERY semantics; publication does not establish support in the selected server/gateway/mobile tooling. [Source](https://www.rfc-editor.org/rfc/rfc10008.html)

**X06 — OWASP: Password Storage Cheat Sheet.** Argon2id guidance supports benchmarking resource parameters; not a declaration that an implementation has passed security review. [Source](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)

**X07 — OWASP: LLM Prompt Injection Prevention Cheat Sheet.** Supports bounded tools and least privilege; filtering alone is not a complete prompt-injection defense. [Source](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html)

**X08 — Ajv: JSON Schema support and options.** Strict validation and dialect/plugin/tool compatibility must be verified for pinned versions. [Source](https://ajv.js.org/json-schema.html)

**X09 — NIST SP 800-63B-4.** Reference for password/authenticator design; local approved password/session policy is a product decision, not a blanket claim of compliance. [Source](https://pages.nist.gov/800-63-4/sp800-63b.html)

Primary technical guidance was consulted on 8 December 2026. EUR-Lex retrieval was blocked and an IARC PDF could not be retrieved; neither is treated as completed legal/scientific validation. Source-dependent rights, jurisdiction applicability and ingredient assessment remain research holds. No implementation, capacity or security test is reported as passed.
