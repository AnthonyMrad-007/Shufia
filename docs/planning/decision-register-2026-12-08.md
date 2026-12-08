# Consolidated decisions, rationale and traceability

Version v0.4 | Consolidated 8 December 2026 | Asia/Beirut | Design baseline; implementation pending

This is the current decision record for the design approved in this conversation. It preserves earlier AM attribution rather than inventing a joint NK/AM/CS signature. “Accepted” means design intent, not implemented or security-tested behavior. Rationale below is the engineering explanation of the accepted choice, not an invented quotation from a participant.

Source labels refer to the submitted proposal (private binary excluded), the explicitly recorded chat approvals/deferrals through this consolidation, [historical D01–D40](source-snapshots/decision-register-v0.3.md), [AM A1–G4 responses](am-responses-v0.3.md), and the [source reconciliation](source-reconciliation-2026-12-08.md). Requirement IDs resolve in the [BRD](../requirements/brd-v0.4.md) and [PRD](../requirements/prd-v0.4.md); document-name references resolve through the [documentation index](../README.md). No unseen message IDs or exact approval timestamps are invented.

## Decision index
| ID | Choice | Status |
| --- | --- | --- |
| DEC-001 | Product surface | Accepted by NK; design only |
| DEC-002 | Backend language | Accepted by NK; design only |
| DEC-003 | Database layout | Accepted by NK; design only |
| DEC-004 | Token form | Accepted by NK; design only |
| DEC-005 | Consumer access lifetime | Accepted by NK; design only |
| DEC-006 | Weekly verification | Accepted by NK; design only |
| DEC-007 | Provider accounts | Accepted by NK; design only |
| DEC-008 | Device-local access | Accepted by NK; design only |
| DEC-009 | Sensitive access proof | Accepted by NK; design only |
| DEC-010 | Sensitive grant window | Accepted by NK; design only |
| DEC-011 | Queued sensitive commands | Accepted by NK; design only |
| DEC-012 | Multiple devices | Accepted by NK; design only |
| DEC-013 | Offline due verification | Accepted by NK; design only |
| DEC-014 | Refresh rotation | Accepted by NK; design only |
| DEC-015 | Logout honesty | Accepted by NK; design only |
| DEC-016 | Realm isolation | Accepted by NK; design only |
| DEC-017 | Staff assurance | Accepted by NK; design only |
| DEC-018 | Staff return and sensitive changes | Accepted by NK; design only |
| DEC-019 | Staff provisioning | Accepted by NK; design only |
| DEC-020 | Staff role model | Accepted by NK; design only |
| DEC-021 | Independent publication review | Accepted by NK; design only |
| DEC-022 | Simpler staff recovery | Accepted by NK; design only |
| DEC-023 | Exceptional recovery | Accepted by NK; design only |
| DEC-024 | Password hashing | Accepted by NK; design only |
| DEC-025 | Password policy | Accepted by NK; design only |
| DEC-026 | Identity anti-abuse | Accepted by NK; design only |
| DEC-027 | Opaque secret construction | Accepted by NK; design only |
| DEC-028 | Recovery codes | Accepted by NK; design only |
| DEC-029 | Consumer password reset | Accepted by NK; design only |
| DEC-030 | Credential linking/removal | Accepted by NK; design only |
| DEC-031 | Guest ownership | Accepted by NK; design only |
| DEC-032 | Onboarding answer states | Accepted by NK; design only |
| DEC-033 | Guest import | Accepted by NK; design only |
| DEC-034 | Conflict and merge semantics | Accepted by NK; design only |
| DEC-035 | Capture limits | Accepted by NK; design only |
| DEC-036 | Upload behavior | Accepted by NK; design only |
| DEC-037 | Acceptance handoff | Accepted by NK; design only |
| DEC-038 | Barcode fast path | Recorded AM direction carried into design; not invented joint sign-off |
| DEC-039 | Independent products | Accepted by NK; design only |
| DEC-040 | Partial result presentation | NK core accepted; AM notice refinement attributed separately |
| DEC-041 | Retry budget | Accepted by NK; design only |
| DEC-042 | Private correction | Accepted by NK; design only |
| DEC-043 | Assessment dimensions | Accepted by NK; design only |
| DEC-044 | Evidence and score hold | Explicit research/team hold; abstention principle accepted |
| DEC-045 | History and staleness | Accepted by NK; design only |
| DEC-046 | Activity distinctions | Accepted by NK; design only |
| DEC-047 | Purchase integrity | Accepted by NK; design only |
| DEC-048 | Feedback revisions | Accepted by NK; design only |
| DEC-049 | Comparison contract | Accepted by NK; design only |
| DEC-050 | Search and assistant entry points | Accepted by NK; design only |
| DEC-051 | Read-only assistant | Accepted by NK; design only |
| DEC-052 | Assistant execution | Accepted by NK; design only |
| DEC-053 | Assistant usage | Accepted by NK; design only |
| DEC-054 | Actual ML | Accepted by NK; design only |
| DEC-055 | Broker choice | Accepted by NK; design only |
| DEC-056 | Queue families | Accepted by NK; design only |
| DEC-057 | Durable command acknowledgement | Accepted by NK; design only |
| DEC-058 | Outbox and deduplication | Accepted by NK; design only |
| DEC-059 | Leases and cancellation | Accepted by NK; design only |
| DEC-060 | SSE observation | Accepted by NK; design only |
| DEC-061 | Redis responsibilities | Accepted by NK; design only |
| DEC-062 | Limiter mechanics | Accepted by NK; design only |
| DEC-063 | Cache consistency | Accepted by NK; design only |
| DEC-064 | Data access stack | Accepted by NK; design only |
| DEC-065 | Migrations | Accepted by NK; design only |
| DEC-066 | Identifiers and times | Accepted by NK; design only |
| DEC-067 | Owner integrity | Accepted by NK; design only |
| DEC-068 | Cross-database coordination | Accepted by NK; design only |
| DEC-069 | Module structure | Accepted by NK; design only |
| DEC-070 | Contracts and validation | Accepted by NK; design only |
| DEC-071 | QUERY method | Accepted by NK; design only |
| DEC-072 | Problem responses | Accepted by NK; design only |
| DEC-073 | Independent security journal | Accepted by NK; design only |
| DEC-074 | Journal ordering | Accepted by NK; design only |
| DEC-075 | Restore generation | Accepted by NK; design only |
| DEC-076 | Identity email privilege | Accepted by NK; design only |
| DEC-077 | Dispatch-time email proofs | Accepted by NK; design only |
| DEC-078 | Sibling proof retry | Accepted by NK; design only |
| DEC-079 | Safe email links | Accepted by NK; design only |
| DEC-080 | Network and media isolation | Accepted by NK; design only |
| DEC-081 | Configuration and secrets | Accepted by NK; design only |
| DEC-082 | Graceful shutdown | Accepted by NK; design only |
| DEC-083 | Observability | Accepted by NK; design only |
| DEC-084 | Failure semantics | Accepted by NK; design only |
| DEC-085 | Threat coverage | Accepted by NK; design only |
| DEC-086 | Budget and rights | Accepted by NK; design only |
| DEC-087 | Privacy and training holds | Explicit research/team hold; flag capability requested |
| DEC-088 | Flutter hold | Explicit team hold on implementation choices |
| DEC-089 | Academic and delivery boundary | Accepted by NK; design only |
| DEC-090 | Publication authorization | Accepted by NK; design only |

## DEC-001 — Product surface

**Decision:** Mobile application only; Shufia consumer and separate Shufia Admin mobile packages. Android consumer demonstration is required; English UI core, Arabic UI optional.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Focuses the required demonstration and keeps staff access visibly distinct. Consumer iOS is not silently reintroduced as a core deliverable.

**Source:** Proposal; later mobile-only and Flutter-TBD instructions

**Refers to:** BR01; PRD ONB; mobile-flows

## DEC-002 — Backend language

**Decision:** TypeScript for Express/Node.js; runtime validation remains mandatory.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Static checks help interface consistency but do not make external JSON, models or provider data trustworthy.

**Source:** NK language selection; ADR 0001

**Refers to:** BR07; NFR07; domain-structure

## DEC-003 — Database layout

**Decision:** PostgreSQL AppDB for identity/private activity/runtime; CatalogueDB for shared catalogue.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Keeps guest import and private transactions atomic while separating shared knowledge and ingestion privileges. This is two logical databases, not two required hosts.

**Source:** NK database boundary; ADR 0003

**Refers to:** BR04; BR07; database/schema-design

## DEC-004 — Token form

**Decision:** Opaque Shufia access and refresh credentials checked against authoritative server state; JWT is not the Shufia session format.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Supports current revocation, gates and separate realms without putting profile information in client-readable claims. Provider protocol tokens remain provider-defined.

**Source:** NK opaque-token approval; ADR 0002

**Refers to:** SES01; session-access-spec

## DEC-005 — Consumer access lifetime

**Decision:** Registered access credentials last one hour; consumer refresh eligibility has a 30-day inactivity limit.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Silent renewal supports mobile continuity while keeping access credentials bounded. Activity must satisfy the approved refresh policy; no artificial keepalive merely to extend sessions.

**Source:** Later session lifecycle approvals

**Refers to:** SES01; session-lifecycle

## DEC-006 — Weekly verification

**Decision:** Weekly fresh verification per device/session, deferred through ongoing active use until the next app opening/return.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Preserves uninterrupted work and the requested periodic reminder. Refreshes, reconnects and another device’s sign-in do not reset this timer.

**Source:** NK same-session continuity and weekly-or-less instruction; subsequent approvals

**Refers to:** SES02; U11; session-lifecycle

## DEC-007 — Provider accounts

**Decision:** Google/Apple users reverify through their provider; no mandatory Shufia password for them.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Avoids collecting provider passwords or inventing a second password requirement. Actual provider freshness guarantees remain unverified integration work.

**Source:** NK provider sign-in choice

**Refers to:** SES02–03; I06

## DEC-008 — Device-local access

**Decision:** Use the phone’s protected biometric/passkey capabilities for convenient local access, subject to platform review.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Local biometric unlock protects device-held material but is not automatically fresh server-verifiable authentication. Server passkey verification is a distinct ceremony.

**Source:** NK simple-phone-access instruction and fresh-proof approvals

**Refers to:** SES03; U10; I07

## DEC-009 — Sensitive access proof

**Decision:** Sensitive credential/device/passkey management requires fresh password, passkey or eligible Google/Apple verification; an existing ordinary session token alone is insufficient.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Reduces harm from an unattended or stolen active session. Provider proof must actually establish required freshness.

**Source:** NK fresh password requirement, then passkey/provider acceptance

**Refers to:** SES03; ADM; session-access-spec

## DEC-010 — Sensitive grant window

**Decision:** Purpose-specific fresh-proof grant is at most five minutes; relock on leaving/backgrounding the sensitive feature, with server expiry as the backstop.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Bounds reuse and prevents a global “recently authenticated” flag from authorizing unrelated actions.

**Source:** NK five-minute-window approval and follow-ups

**Refers to:** SES03; session-access-spec

## DEC-011 — Queued sensitive commands

**Decision:** Validate the fresh grant when the command is accepted and bind actor, realm, purpose, target, input fingerprint, security revision and recovery generation.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** A durable accepted command does not expire merely because its short proof expires while queued. Execution still rechecks current permission, security state, target and cancellation.

**Source:** Later accepted proof-at-acceptance clarification

**Refers to:** ADM; durable-work; identity-email

## DEC-012 — Multiple devices

**Decision:** Allow multiple consumer devices with independent weekly timers.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Avoids unexpected global logout and makes device-specific revocation possible. A compromised family does not automatically revoke a new independent session.

**Source:** NK multi-device answer and later lifecycle approvals

**Refers to:** SES01–04; I05

## DEC-013 — Offline due verification

**Decision:** Allow offline capture while weekly verification is due, within the same two-photo/24-hour limits; authenticated uploads/actions wait for sign-in.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Keeps the camera useful during shopping without treating offline storage as server authorization. Other explicit setup gates still apply.

**Source:** NK offline-capture answer

**Refers to:** QUE01–04; SES02; U09

## DEC-014 — Refresh rotation

**Decision:** Single-flight refresh, atomic old-credential consumption and successor creation; recognized consumed-token reuse revokes the affected family/session and dependent grants.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Prevents concurrent clients from producing uncontrolled credential branches. A lost rotation response needs conservative reconciliation/fresh sign-in, not secret replay from stored receipts.

**Source:** Accepted session rotation/reuse design

**Refers to:** SES01; session-lifecycle

## DEC-015 — Logout honesty

**Decision:** Online logout revokes scoped server authority and clears local presentation/credentials. Offline logout clears local access but cannot claim confirmed server revocation.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Avoids promising a network effect while disconnected. Explicit logout/owner change must address queued-photo deletion and never transfer private captures silently.

**Source:** Accepted logout and queue ownership rules

**Refers to:** SES05; QUE06; mobile-flows

## DEC-016 — Realm isolation

**Decision:** Consumer, guest and staff authority remain independent, even when staff and consumer email strings match.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Email equality does not transfer ownership, staff privileges, sessions or recovery rights.

**Source:** NK same-email independent-account approval

**Refers to:** BR04; ONB08; ADM01

## DEC-017 — Staff assurance

**Decision:** Normal staff sign-in uses password plus a separately enrolled staff passkey; 15-minute inactivity and eight-hour absolute session limits.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Separates privileged assurance from consumer convenience. Polling, refresh and SSE traffic do not count as deliberate activity.

**Source:** Accepted staff session decisions

**Refers to:** ADM01; session-access-spec

## DEC-018 — Staff return and sensitive changes

**Decision:** Fresh staff passkey on return/background resume while the session remains valid; sensitive administration requires fresh password plus passkey as specified for that action.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Prevents passive connectivity from keeping privileged access open or satisfying a new administrative ceremony.

**Source:** Accepted staff freshness decisions

**Refers to:** ADM08; session-access-spec

## DEC-019 — Staff provisioning

**Decision:** Invitation-only after restricted operator first-admin bootstrap; preserve at least one activated administrator.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Provides an initial trust root without a public bootstrap route or arbitrary default admin account.

**Source:** Accepted bootstrap/invitation/last-admin approvals

**Refers to:** ADM02; ADM08; security-plans

## DEC-020 — Staff role model

**Decision:** Contributor, Reviewer and Administrator are additive role bundles; administrative status does not automatically grant content approval or personal consumer-history access.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Supports least privilege and separation of duties. Aggregate analytics remains a distinct permission assignment decision.

**Source:** Accepted staff role decisions; AM F1; analytics hold

**Refers to:** ADM03–04; P11

## DEC-021 — Independent publication review

**Decision:** A different authorized Reviewer approves the exact submitted content revision; no self-approval.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Stops edits after review from inheriting an older approval and preserves accountable scientific/catalogue publication. Evidence-depth competence remains team TBD.

**Source:** Accepted publication decisions; AM F1

**Refers to:** ADM05–07; S01–02

## DEC-022 — Simpler staff recovery

**Decision:** An unused recovery code substitutes for the lost passkey step with password; manual recovery uses one other Administrator and established-channel approval, not a multi-party bureaucracy.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Keeps recovery demonstrable without turning consumer email access into staff privilege. Restricted recovery preserves roles and re-enrolls assurance.

**Source:** NK simpler-recovery request; accepted recovery design

**Refers to:** ADM09; session-access-spec

## DEC-023 — Exceptional recovery

**Decision:** If no administrator is available, restricted operator-console recovery applies only to an existing enabled administrator; never a public escalation route.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Provides a bounded last resort without allowing account creation or privilege promotion from a recovery request.

**Source:** Accepted exceptional staff recovery

**Refers to:** ADM09; recovery

## DEC-024 — Password hashing

**Decision:** Argon2id through the argon2 package; unique salt and encoded parameters, starting floor 19 MiB, t=2, p=1 with measured tuning.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Uses memory-hard password storage; the floor is not a capacity benchmark or a claim of sufficient production tuning. Verify outside a long transaction then guard credential revision before changing state.

**Source:** Accepted password-storage pass

**Refers to:** NFR01; security-plans; I11

## DEC-025 — Password policy

**Decision:** 15–128 Unicode code points after NFC normalization; no trim/case-fold, truncation, arbitrary composition rules or routine forced password changes.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Makes accepted strings reproducible and usable. Weekly proof requests verification, not password replacement. Known-bad blocklist source remains TBD.

**Source:** Accepted password-policy pass

**Refers to:** NFR01; I11

## DEC-026 — Identity anti-abuse

**Decision:** Generic unauthenticated outcomes, bounded dummy-hash work and rate limits; no automatic wrong-password retry or permanent attacker-triggered lock. Unknown limiter authority yields 503.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Balances enumeration resistance and resource exhaustion without giving outsiders a durable lockout primitive. Numerical budgets remain measured configuration.

**Source:** Accepted identity abuse rules

**Refers to:** NFR01; I10

## DEC-027 — Opaque secret construction

**Decision:** 32 cryptographically random bytes encoded base64url for session/workflow secrets; store purpose/realm-separated HMAC-SHA-256 verifiers with key version.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** High-entropy opaque credentials need verifier lookup and explicit key custody, not plaintext persistence. Recovery codes use their separately approved construction.

**Source:** Accepted cryptographic representation decisions

**Refers to:** NFR01; schema-design; runtime-policy

## DEC-028 — Recovery codes

**Decision:** 128-bit random single-use codes in grouped Base32; account/set/purpose-bound HMAC verifiers; replacement invalidates the earlier set.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Provides offline-possession recovery while preventing old codes from reviving after replacement, consumption or restoration. Code count and attempt values remain TBD.

**Source:** Accepted recovery-code pass

**Refers to:** ADM09; I10–11; security-journal

## DEC-029 — Consumer password reset

**Decision:** A reset request alone changes no account/session state; successful restricted redemption replaces the credential, revokes all consumer sessions and requires normal sign-in.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Avoids attacker-triggered logout and avoids turning a reset proof into a normal browsing token. Provider-only recovery remains with its provider.

**Source:** Accepted reset lifecycle

**Refers to:** SES04; session-access-spec; identity-email

## DEC-030 — Credential linking/removal

**Decision:** Require proof of both identities for linking; never email-only auto-link. Fresh removal preserves a usable route and revokes affected provenance-bound sessions.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Protects account ownership without unnecessarily revoking unrelated independent credentials. Exact provider/link screens remain to specify.

**Source:** Accepted identity-linking/passkey management rules

**Refers to:** ONB; I05–07

## DEC-031 — Guest ownership

**Decision:** Synchronize guests under pseudonymous random identifiers plus separate secret ownership proof; public ID is not authority.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Enables a useful trial without pretending server-linked histories are anonymous or safely recoverable from a guessable ID.

**Source:** NK guest-sync approval; AM C4; later ownership design

**Refers to:** ONB04; I01–02

## DEC-032 — Onboarding answer states

**Decision:** Keep declared values, explicitly none declared and unanswered distinct; setup is strict and quick.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Prevents skipping a field from being interpreted as “no allergies” and supports honest partial compatibility.

**Source:** NK onboarding instruction; AM A3/C1

**Refers to:** ONB02–03; PRF

## DEC-033 — Guest import

**Decision:** Optional preview/confirmation into a new or existing consumer account; revalidate both proofs and revisions; atomic selected-data transfer plus guest retirement in AppDB.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Prevents partial imports, duplicate transfer and revived guest access. Cross-database catalogue mutation is not part of the import.

**Source:** NK import approvals; AM C3–C4; transaction approvals

**Refers to:** ONB04–07; schema-design; pseudocode

## DEC-034 — Conflict and merge semantics

**Decision:** AND/no silent weakening; distinct allergies accumulate after alias normalization; none-versus-listed conflicts require declare/remove/unanswered resolution.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Keeps unanswered from clearing a known allergy. The active conflict gate remains after prompt dismissal; optional-import abort semantics require explicit review.

**Source:** NK allergy-conflict gate; AM C2–C3

**Refers to:** ONB05; S08; I03–04

## DEC-035 — Capture limits

**Decision:** Up to two products per photo and two pending photos per device; 24-hour TTL from capture for unaccepted local photos.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Provides a clear offline/storage boundary. Accepted server jobs have a separate lifecycle and retention policy.

**Source:** NK revised capture/queue limits; accepted queue pass

**Refers to:** SCN02; QUE01–04

## DEC-036 — Upload behavior

**Decision:** Wi-Fi automatic upload by default, cellular disabled unless user changes settings; FIFO with one upload in progress at a time.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Matches a seamless but data-conscious mobile experience; OS scheduling remains best effort.

**Source:** NK upload preference; later queue approvals

**Refers to:** QUE02; U10

## DEC-037 — Acceptance handoff

**Decision:** Free the local pending slot only after confirmed durable server acceptance; staged bytes alone are not processing acceptance.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Makes response loss reconcilable and prevents deleting the only available capture before the server owns durable work.

**Source:** AM B5; accepted staged-upload/acceptance design

**Refers to:** QUE03; durable-work

## DEC-038 — Barcode fast path

**Decision:** Ordinary barcode lookup uses request/response and does not require photo upload, OCR or a pending-photo slot.

**Status:** Recorded AM direction carried into design; not invented joint sign-off

**Reasoning / consequences:** Keeps a known catalogue lookup responsive and prevents the two-photo budget from becoming a barcode limit.

**Source:** AM B1; design continuation from supplied answers

**Refers to:** SCN01; HTTP contracts

## DEC-039 — Independent products

**Decision:** One parent per accepted photo, up to two independent product items; never combine labels or block one success behind the other.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Preserves usable partial results and clear retry/cancellation ownership. Extra front/back associations remain explicit, not inferred.

**Source:** NK partial-result approval; AM B2–B3; runtime pass

**Refers to:** SCN02; D09; U07

## DEC-040 — Partial result presentation

**Decision:** Show the successful product immediately; do not render a failed-product success card or force correction. AM additionally requested a brief failure/retry notice.

**Status:** NK core accepted; AM notice refinement attributed separately

**Reasoning / consequences:** Maintains NK’s successful-card-only behavior while preserving AM’s separately attributed recovery refinement. Exact mobile presentation stays TBD.

**Source:** NK earlier display instruction; AM B3

**Refers to:** SCN02; U04/U07

## DEC-041 — Retry budget

**Decision:** One initial plus three transient retries per product logical operation, coordinated across layers; manual retry is new work with a new idempotency identity and current admission.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Prevents multiplied retries and accidental replay of terminal effects. Broker delivery count is not a new business attempt budget.

**Source:** NK retry instruction and accepted durable-work pass

**Refers to:** SCN05; durable-work

## DEC-042 — Private correction

**Decision:** Preserve original and corrected label versions; corrected assessments remain private/provisional until reviewed shared publication.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Allows barcode mismatch handling without consumer edits poisoning shared facts or historical provenance.

**Source:** NK label-difference requirement; AM A5; later version rules

**Refers to:** SCN03; S06; D12

## DEC-043 — Assessment dimensions

**Decision:** Separate general numerical score, personal compatibility, predicted preference and 1–5 user experience rating.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Each answers a different question. A high general number must not override an allergy conflict or uncertain suitability.

**Source:** NK numerical-score approval; AM A1/A6; later BRD/PRD approvals

**Refers to:** BR01–03; S03–10

## DEC-044 — Evidence and score hold

**Decision:** Scientific evidence depth, formula, scale, weights, minimum inputs and AM-dependent detailed models remain TBD. Abstain from unsupported numeric conclusions.

**Status:** Explicit research/team hold; abstention principle accepted

**Reasoning / consequences:** Prevents requirements consolidation from fabricating validated health methodology or rewarding missing data.

**Source:** Explicit NK evidence-depth/AM-dependency deferrals; AM A1/A2

**Refers to:** S01–07; BR01

## DEC-045 — History and staleness

**Decision:** Store dated version-pinned results; flag relevant catalogue/profile/rule changes and offer explicit new assessment, never silently rewrite or charge for reopening history.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Supports understandable auditability and predictable resources. Personal retention still governs how long snapshots exist.

**Source:** NK dated-history approval; AM D2; accepted version/reassessment design

**Refers to:** PRF02; DISC08–09

## DEC-046 — Activity distinctions

**Decision:** Scanning, buying, trying and reviewing are distinct optional actions. Products tried as gifts/samples may be rated without a purchase.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Avoids false purchase labels and preserves richer voluntary feedback.

**Source:** NK feedback approvals; AM D4; D38 historical register

**Refers to:** ACT01; FBK01–02

## DEC-047 — Purchase integrity

**Decision:** Dated repeat purchases, no stores/prices; one idempotent response link per scan item; correction to not bought logically voids its linked event without deleting unrelated purchases.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Separates repeated physical purchases from retry duplicates and makes corrections transactional.

**Source:** NK activity approvals; accepted purchase-response transaction design

**Refers to:** ACT02–05; pseudocode

## DEC-048 — Feedback revisions

**Decision:** Registered-only optional category 1–5 criteria/text; one current review per consumer/product plus revisions and formulation/input references.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Keeps updates attributable and scientifically distinct. Criteria lists, visibility, public moderation and some canonical-merge details remain open.

**Source:** NK feedback approvals; AM D3/G3; later PRD

**Refers to:** FBK01–04; F01–04

## DEC-049 — Comparison contract

**Decision:** Two same-functional-group slots; current facts and compatibility stay separate; unknown grouping/insufficient facts cannot force a winner.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Preserves apples-to-apples use and avoids calling an incompatible product personally preferable solely from a general score.

**Source:** NK shampoo-vs-shampoo rule; AM A6/D1; later DISC approvals

**Refers to:** DISC01–04; S10

## DEC-050 — Search and assistant entry points

**Decision:** Catalogue search by name, brand and category; Ask Shufia contextual actions attach a selected product or comparison.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Makes scanning optional for known items and anchors assistant context in an explicit user task.

**Source:** Historical D34/D39 approvals; later ASK/PRD

**Refers to:** SCN; ASK02; mobile-flows

## DEC-051 — Read-only assistant

**Decision:** Registered-only Ask Shufia automatically retrieves authorized relevant profile/scans/purchases/ratings; no arbitrary SQL, network browsing tools or business writes.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Supports useful explanation without model-mediated changes or unbounded exfiltration surfaces. Functional context access is not blanket legal consent or training permission.

**Source:** NK automatic-context/read-only approvals; AM D5; ASK approvals

**Refers to:** ASK01–04; P08/P10; threat-model

## DEC-052 — Assistant execution

**Decision:** One active generation per conversation, ordered messages, actual context/version references and saved complete or explicitly incomplete output.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Avoids mixed replies and preserves what the answer actually used. Reconnect observes saved work rather than generating or charging again.

**Source:** Accepted assistant runtime/context pass

**Refers to:** ASK06–09; durable-work; HTTP contracts

## DEC-053 — Assistant usage

**Decision:** Rolling limits with durable AppDB reservations and usage ledger; enforcement is separate from Redis abuse limiting. Units/window/counts remain TBD.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Keeps quota accounting consistent under concurrency and response loss without pretending external inference is exactly once.

**Source:** NK rolling-limit direction; later quota approvals

**Refers to:** ASK05; M07; durable-work

## DEC-054 — Actual ML

**Decision:** Demonstrate trained recommendation ML evaluated against a meaningful baseline; hard eligibility is not a learned preference.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Meets the proposal’s ML commitment without conflating deterministic filters or attractive examples with generalization.

**Source:** Proposal; NK academic objectives; accepted DISC/BRD

**Refers to:** BR06; M01–04; V03

## DEC-055 — Broker choice

**Decision:** RabbitMQ for work delivery; AppDB remains authoritative for jobs, attempts, reservations and completion.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Provides visible distributed-work integration without delegating business truth to transient broker delivery. Kafka was considered, not selected.

**Source:** NK queue request and subsequent accepted RabbitMQ design

**Refers to:** BR05; durable-work; ADR 0004

## DEC-056 — Queue families

**Decision:** Separate scan.jobs, recommendation.jobs, assistant.jobs, notification.jobs and identity-email.jobs.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Provides per-workload privilege, concurrency and resource boundaries; the fifth queue prevents ordinary notifications from minting identity proofs.

**Source:** Accepted runtime split; latest identity-email approvals

**Refers to:** runtime-spec; identity-email; ADR 0009

## DEC-057 — Durable command acknowledgement

**Decision:** Commit authorized operation/job/input references/idempotency/reservation/outbox first; return accepted receipt, process asynchronously and return completion separately.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** A 202 promises durable receipt, not eventual success. Long requests do not need one indefinitely held connection.

**Source:** NK separate-connections/queue instruction; accepted job transaction rules

**Refers to:** BR05; durable-work

## DEC-058 — Outbox and deduplication

**Decision:** Each database commits its own transactional outbox; consumers maintain deduplication/inbox state and idempotent effect receipts.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Broker redelivery and lost acknowledgements can repeat delivery without repeating committed logical effects. No global exactly-once provider claim.

**Source:** Accepted durable dispatch/publication design

**Refers to:** NFR03; durable-work; data-access

## DEC-059 — Leases and cancellation

**Decision:** Workers publish only with a current lease/fence; cancellation and completion lock operation then jobs in stable order. First committed compatible terminal decision wins.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Stale workers cannot overwrite newer state. Cancellation prevents new successful publication after its effective commit while completed siblings remain available.

**Source:** Accepted cancellation/fencing race pass

**Refers to:** NFR03; durable-work; pseudocode

## DEC-060 — SSE observation

**Decision:** One authenticated foreground SSE stream with owner/realm-bound durable cursors, ordered counters, revision deduplication and bounded replay/snapshot recovery.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Separates observation from work creation and avoids missing events across reconnect/bootstrap. Numeric buffers and replay retention remain open.

**Source:** AM F3; later accepted SSE journal/checkpoint design

**Refers to:** F3; O12; http-contracts

## DEC-061 — Redis responsibilities

**Decision:** Separate shared-catalogue cache and rate-limiter instances; never make cache the sole session/job/usage authority.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Keeps memory eviction from disabling abuse controls and prevents private response caching across users.

**Source:** NK caching/rate limiting goal; accepted separate-instance design

**Refers to:** NFR01–05; O06/O11; ADR 0005

## DEC-062 — Limiter mechanics

**Decision:** Atomic sorted-set/Lua rolling enforcement; known exceeded limit gives 429, unknown required enforcement gives 503.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Demonstrates Redis data structures and concurrency while preventing outages from becoming unlimited access. Numeric budgets and recovery policy remain TBD.

**Source:** Accepted Redis enforcement pass

**Refers to:** NFR05; O09/O11

## DEC-063 — Cache consistency

**Decision:** Cache only eligible published shared facts under version-aware keys; bounded authoritative fallback and outbox invalidation.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** TTL alone cannot prove withdrawal or current eligibility. No cached personal profile/chat/compatibility response is globally shared.

**Source:** Accepted cache/withdrawal design

**Refers to:** NFR02; NFR10; O11

## DEC-064 — Data access stack

**Decision:** Kysely plus pg, module repositories and one UnitOfWork for AppDB cross-module transactions.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Keeps SQL explicit, parameterized and transaction ownership reviewable without exposing persistence in domain objects.

**Source:** Accepted Kysely/pg and transaction design

**Refers to:** NFR08; data-access; ADR 0006

## DEC-065 — Migrations

**Decision:** Separate KyselyMigrator streams/history per database; strict order, frozen applied files, separate migration credentials and no API/worker auto-migration.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Avoids duplicate execution, hidden DDL privileges and schema drift. Nontransactional DDL gets an explicit reviewed procedure.

**Source:** Accepted migration passes

**Refers to:** migration-policy; ADR 0006

## DEC-066 — Identifiers and times

**Decision:** Server-generated UUIDv4 identifiers/generations; timestamptz(3), calendar date and IANA zone text; positive bigint revisions/sequences/fences serialized as decimal strings in JSON.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Makes references stable and avoids JavaScript precision loss or implicit timezone conversions. Exact scientific fields remain deferred.

**Source:** Accepted shared representation pass

**Refers to:** NFR07; schema-design; http-contracts

## DEC-067 — Owner integrity

**Decision:** AppDB access_subjects plus consumer/staff/guest subtype records, composite kind-aware references and planned deferred exactly-one-subtype enforcement.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Replaces unchecked generic owner ID pairs with database-enforced type/ownership relationships. It does not replace application authorization.

**Source:** Accepted ownership/FK design

**Refers to:** BR04; schema-design

## DEC-068 — Cross-database coordination

**Decision:** No native cross-database FK or single local transaction. Use stable catalogue references, local receipts/outboxes and reconciliation for publication.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Prevents false atomicity claims and keeps private imports wholly in AppDB. Physical constraints cannot validate external catalogue references.

**Source:** NK two-DB boundary; accepted cross-DB design

**Refers to:** BR04–05; data-access

## DEC-069 — Module structure

**Decision:** Seven contexts: IdentityAccess, ConsumerProfiles, ProductKnowledge, ScanningAssessment, ActivityFeedback, Discovery, AskShufia; domain/application/infrastructure/transport layers.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Demonstrates DDD and OOP through cohesive ownership and explicit ports; one context does not imply a separate microservice.

**Source:** Accepted DDD/module-boundary passes

**Refers to:** BR07; domain-structure; ADR 0010

## DEC-070 — Contracts and validation

**Decision:** JSON Schema 2020-12 with strict Ajv; no automatic coercion/default insertion/unknown-field deletion. Maintain OpenAPI and AsyncAPI contracts.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Keeps validated intent explicit across API, workers and mobile. Exact plugin, type generator and supported document versions remain TBD.

**Source:** Accepted contract/validation passes

**Refers to:** NFR07; http-contracts; O07; ADR 0007

## DEC-071 — QUERY method

**Decision:** Use bounded read-only JSON QUERY for selected catalogue/activity/staff searches; safe/idempotent, no inference/job creation, no-store and declared accepted query media type.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Supports expressive structured reads without claiming every tool handles the new method. Compatibility or fallback changes require explicit evidence.

**Source:** NK request to include new query method; subsequent approvals

**Refers to:** NFR07; O08; http-contracts

## DEC-072 — Problem responses

**Decision:** RFC 9457-style safe errors with stable application codes and consistent auth/gate/version/limit/unavailability distinctions.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Mobile can recover without refresh loops, enumeration or accidental command replay. Internal details and secrets stay out of problem bodies.

**Source:** Accepted HTTP outcome pass

**Refers to:** NFR01; NFR07; http-contracts

## DEC-073 — Independent security journal

**Decision:** Protected append-only segmented server journal, single writer, RFC 8785 canonical bytes, HMAC-SHA-256 chain, sequence/key identifiers and trusted checkpoints.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Preserves security-invalidating facts across database restore; a valid chain alone cannot prove the tail is complete. Host+key compromise remains outside the guarantee.

**Source:** NK save journal on server and later journal approvals

**Refers to:** NFR01; NFR06; security-journal; ADR 0008

## DEC-074 — Journal ordering

**Decision:** Prepare database intent, durably acknowledge protected journal intent, commit covered security mutation/audit/completion outbox, append completion; reconcile uncertain intent using actual commit evidence.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** An intent is not proof the DB mutation happened; neither response loss nor restore may revive consumed/revoked authority. No distributed atomicity claim.

**Source:** Accepted journal protocol pass

**Refers to:** NFR03; T03/T10; security-journal

## DEC-075 — Restore generation

**Decision:** Before restored identity access, establish journal/checkpoint authority, apply security invalidations and advance recovery generation; reconcile jobs, leases, outbox and usage before resuming.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Prevents stale tokens, consumed recovery proofs and superseded attempts from becoming current after rollback. Missing authority restricts access instead of guessing.

**Source:** Accepted restore/recovery pass

**Refers to:** NFR06; recovery; pseudocode

## DEC-076 — Identity email privilege

**Decision:** Dedicated identity-email.jobs worker may mint proofs only for already eligible authorized workflows, without gaining role/password-change rights.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Separates proof issuance from ordinary notifications and from redemption/business authority.

**Source:** Latest accepted identity-email design

**Refers to:** ONB01; NOT04; identity-email; ADR 0009

## DEC-077 — Dispatch-time email proofs

**Decision:** Mint raw proof in RAM at dispatch; persist its verifier, expiry and attempt metadata before sending; no raw proof/email body in outbox, logs or receipts.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Allows broker redelivery without persisting reusable identity secrets. The mail itself necessarily contains the proof; provider handling still needs review.

**Source:** Accepted dispatch-time proof flow

**Refers to:** NFR01; identity-email

## DEC-078 — Sibling proof retry

**Decision:** A bounded resend may issue a sibling within the original workflow deadline; it does not revoke an earlier still-valid sibling solely because of resend. Redeeming one atomically consumes the stage and all siblings.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** A response-loss retry can deliver multiple emails without creating duplicate account transitions. Counts, cooldowns and lifetimes remain explicit open values.

**Source:** Accepted identity-email retry/redemption decisions

**Refers to:** I08; identity-email

## DEC-079 — Safe email links

**Decision:** GET/preview does not consume a workflow proof; explicit state-changing redemption performs the protected transition.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Mail scanners and previews must not exhaust a reset/invitation/verification token merely by following the link.

**Source:** Accepted email redemption behavior

**Refers to:** ONB01; identity-email

## DEC-080 — Network and media isolation

**Decision:** Public TLS gateway only; private DB/Redis/Rabbit/files; isolated bounded media decoder with only job file/scratch, no credentials or network.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Contains parser and network attack surfaces without assuming same-host logical boundaries survive root compromise. Numeric isolation settings remain unmeasured.

**Source:** Accepted trust-boundary/media-security pass

**Refers to:** NFR01; threat-model; security-plans

## DEC-081 — Configuration and secrets

**Decision:** Validate immutable versioned configuration snapshots and narrow policy views; secret references are configured/allowlisted, never client-controlled paths.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Prevents arbitrary file/secret access and inconsistent mid-job settings. Missing mandatory secrets means unready; missing optional capability disables only that capability.

**Source:** Accepted config/keyring passes

**Refers to:** NFR01; runtime-policy

## DEC-082 — Graceful shutdown

**Decision:** On SIGTERM become unready, stop accepting/claiming, drain bounded work and preserve uncertain durable attempts; ordinary restart does not change session recovery generation.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Supports predictable server operations without fabricating terminal success or revoking everyone on each deployment.

**Source:** Accepted lifecycle/shutdown pass

**Refers to:** NFR03; recovery; runtime-policy

## DEC-083 — Observability

**Decision:** Pino logs and prom-client/Prometheus metrics conditionally selected; allowlisted metadata, low-cardinality labels and separate critical audit/journal.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Demonstrates operations without leaking profiles, tokens, chat/label content or exploding metric series. Exact versions, retention, dashboard and capacity remain checked.

**Source:** Accepted observability pass

**Refers to:** NFR09; O10

## DEC-084 — Failure semantics

**Decision:** Dependency-specific failure matrix; protected authority/required limiter unknown fails closed, cache may use bounded DB fallback, broker delay leaves durable outbox, notification failure does not erase result.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Preserves truthful user states and avoids treating unavailable evidence as not-found or compatible.

**Source:** Accepted degraded-mode pass

**Refers to:** NFR03–06; recovery

## DEC-085 — Threat coverage

**Decision:** STRIDE-based boundaries plus T01–T11 for replay, injection, attribution, leakage, exhaustion, privilege, duplicates, AI injection, misleading science, restore and supply chain.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Maps design controls to observable acceptance evidence rather than calling a written plan a passed security assessment.

**Source:** Accepted threat-model passes

**Refers to:** NFR01; threat-model; verification-matrix

## DEC-086 — Budget and rights

**Decision:** No mandatory spend beyond domain/server; require compatible open-source technology and separate data/model/commercial/redistribution review.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Free trials, source availability and popularity do not establish rights or sustainable operating costs. Redis release/edition and mail/AI/backup feasibility remain open.

**Source:** NK open-source/no-additional-budget constraint; AM G4

**Refers to:** BR08; G09; O06

## DEC-087 — Privacy and training holds

**Decision:** Retention, deletion/export, country/age/legal rules, external personal-context transfers and user-data training/opt-out evaluation remain explicitly held; engineer later eligibility flags now.

**Status:** Explicit research/team hold; flag capability requested

**Reasoning / consequences:** Avoids turning functional use of the chatbot into blanket legal consent or training permission. Synthetic/otherwise permitted evaluation data is a separate rights decision.

**Source:** Explicit NK policy/AM-research deferrals; AM G1/G3

**Refers to:** P01–11; M03; BR04

## DEC-088 — Flutter hold

**Decision:** Flutter/Dart is accepted; architecture library, state management, routing, secure-storage/background plugins and exact screens remain team TBD.

**Status:** Explicit team hold on implementation choices

**Reasoning / consequences:** Preserves the explicit deferral while allowing functional flows and API contracts to be specified.

**Source:** NK Flutter-TBD instruction

**Refers to:** U01–12; mobile-flows

## DEC-089 — Academic and delivery boundary

**Decision:** Demonstrate actual functionality and course principles; installable demo builds first, store distribution and market launch later. Final submission date recorded as 16 April 2027.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Separates advisor demonstration from production/compliance readiness. No completion claim is made for past proposal/progress milestones.

**Source:** Proposal; NK deadline extension and academic-objective instruction

**Refers to:** BR06; BR09; V01–08

## DEC-090 — Publication authorization

**Decision:** This user request authorizes consolidation and push to GitHub in documentation folders, superseding the prior temporary write freeze for this task.

**Status:** Accepted by NK; design only

**Reasoning / consequences:** Makes the current action authorized without interpreting it as permission to merge main, deploy, collect data or approve unsettled policy.

**Source:** NK current consolidation-and-push instruction

**Refers to:** consolidation-closeout; meeting README
