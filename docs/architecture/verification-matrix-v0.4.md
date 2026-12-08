# Planned verification and evidence matrix

Version v0.4 | Consolidated 8 December 2026 | Asia/Beirut | Design baseline; implementation pending

Every row below is **PLANNED — NOT EXECUTED**. The documentation consolidation runs repository/content/link/fragment checks only; those do not prove runtime authentication, SQL concurrency, broker delivery, security, load, ML quality or restoration. Earlier ARC-01–ARC-20 cases remain recoverable in the prior commit; the expanded current matrix uses VER IDs to avoid silently changing their historical meaning.

| ID | Scenario | Observable acceptance intent | Requirement / threat |
| --- | --- | --- | --- |
| VER-001 | Token realm | Consumer/staff/guest/restricted proofs cannot substitute for each other, including identical emails. | ONB08; SES04; T01/T06 |
| VER-002 | Access and refresh timing | One-hour access and 30-day inactivity obey current server authority; no artificial keepalive. | SES01; T01 |
| VER-003 | Weekly active use | Cross weekly due during ongoing use, then require qualifying proof on next opening/return. | SES02; U11 |
| VER-004 | Independent device | Proof/revocation on one device does not reset or revoke a new unrelated session accidentally. | SES02/04; T01 |
| VER-005 | Offline due capture | Retain two-photo/24-hour behavior offline while due; wait for eligible auth before upload. | QUE01–04; SES02 |
| VER-006 | Refresh concurrency | Two clients/callers serialize refresh; recognized consumed reuse revokes the correct family only. | SES01; T01/T07 |
| VER-007 | Refresh response loss | No raw successor secret in receipt/log; uncertainty does not loop an old token indefinitely. | SES01; T01 |
| VER-008 | Sensitive purpose | Ordinary token, wrong target/purpose or expired grant cannot start a new sensitive command. | SES03; T01/T06 |
| VER-009 | Accepted sensitive job | Grant expiry alone does not cancel already accepted bound work; current revocation still stops execution. | ADM10; T06/T07 |
| VER-010 | Provider freshness | New token issuance without actual qualifying freshness cannot satisfy weekly/sensitive proof. | SES02–03; I06 |
| VER-011 | Staff idle and absolute | Passive stream/poll/refresh does not reset 15-minute inactivity or eight-hour maximum. | ADM01; T06 |
| VER-012 | Staff exact review | Self-review or changed revision after review cannot publish under the earlier approval. | ADM05–07; T06/T09 |
| VER-013 | Last administrator | Concurrent role removals/suspensions cannot leave no activated administrator. | ADM08; T06 |
| VER-014 | Recovery code | Single-use/set replacement and role-preserving recovery; no public admin promotion. | ADM09; T01/T06/T10 |
| VER-015 | Reset request | Request alone neither revokes sessions nor changes password; successful redemption does scoped revocation. | SES04; T01/T05 |
| VER-016 | Typed owner FK | Wrong subject subtype or parent/child pairing fails constraints/authorization without data leakage. | NFR01–02; T02/T04 |
| VER-017 | Profile concurrent edit | Stale revision cannot silently remove a newer allergy. | PRF01; T02/T09 |
| VER-018 | Guest import | Both proofs, selected revision checks, atomic transfer/retirement and replay without revival. | ONB04–07; T04/T07/T10 |
| VER-019 | Conflict gate | Dismissed prompt stays gated; explicit none/unanswered/declared semantics preserved. | ONB02/05; T09 |
| VER-020 | Photo acceptance | Staged transfer or lost response cannot free the slot without confirmed durable receipt. | QUE03; T07 |
| VER-021 | Queue limits/time | Third photo rejected; device clock/reboot/expiry behavior does not silently extend TTL. | QUE01/04; U09 |
| VER-022 | Independent regions | Two-product OCR/correction never mixes text; one success displays while the other fails. | SCN02–03; T02/T09 |
| VER-023 | Retry multiplication | One initial plus three transient retries across layers; redelivery is not a fresh budget. | SCN05; T05/T07 |
| VER-024 | Cancel/finish race | Same lock order; first committed compatible terminal state wins; completed siblings retained. | NFR03; T07 |
| VER-025 | Stale worker fence | Expired/superseded attempt cannot publish or settle another logical charge. | NFR03; T07/T10 |
| VER-026 | Outbox uncertainty | Crash before/after broker confirmation redelivers safely; consumer effect uniqueness holds. | NFR03; T07 |
| VER-027 | Cross-DB publication | Catalogue commit with lost app outcome reconciles by one command identity; no pretend atomicity. | ADM07; T07 |
| VER-028 | Purchase correction | Retried answer creates one link; not-bought correction voids only its own event atomically. | ACT02–05; T07 |
| VER-029 | Tried without purchase | Gift/sample review does not require or fabricate a purchase. | ACT01; FBK02 |
| VER-030 | Review revisions | Registered-only write, one current pointer, immutable formulation/criterion-linked revisions. | FBK01–04; T02/T09 |
| VER-031 | Hard eligibility | Learned preference/general score cannot override a declared restriction or imply unknown suitability. | DISC06; T09 |
| VER-032 | History read | Saved result retrieval/reconnect does not create inference or change historical references. | DISC08–09; ASK09; T07/T09 |
| VER-033 | Assistant busy/order | One active generation/conversation; server order and cancellation preserve saved incomplete state. | ASK06–09; T07 |
| VER-034 | Usage concurrency | One logical reservation/settlement on replay; unknown external cost stays reconcilable. | ASK05; T05/T07 |
| VER-035 | Prompt injection | Retrieved hostile text cannot grant SQL/network/write access or reveal another consumer’s context. | ASK04; T04/T08 |
| VER-036 | Grounded answer | Unsupported/conflicting/absent evidence triggers honest limits/abstention; citations match retrieved revisions. | ASK07–08; T08/T09 |
| VER-037 | SSE ownership | Foreign owner/realm/generation cursor cannot return private events. | NFR01–02; T01/T04 |
| VER-038 | SSE bootstrap gap | Racing commits around checkpoint/snapshot/buffer yield no missed logical state. | NFR03; F3 |
| VER-039 | SSE backpressure | Bounded backlog, expired cursor and reconnect storm use safe recovery without unbounded memory. | NFR05; T05 |
| VER-040 | SSE authority expiry | Stop further protected output on expiry/revocation/authority loss; no timer reset from heartbeat. | SES; NFR01; T04 |
| VER-041 | QUERY compatibility | Actual gateway/server/schema/mobile path accepts bounded QUERY with no-store; no inference side effect. | NFR07; O08 |
| VER-042 | Validation and problems | No coercion/unknown deletion; stable syntax/domain/auth/gate/conflict/limit/unavailable errors. | NFR01/07; T02 |
| VER-043 | Cache withdrawal | New selection cannot rely only on stale TTL after withdrawal; no shared personalized response. | NFR02/10; T04/T09 |
| VER-044 | Limiter outage | Unknown enforcement gives 503, known exceedance 429; restart never creates unlimited admission. | NFR05; T05 |
| VER-045 | Media sandbox | Malicious/oversized decode cannot reach secrets/network or exceed chosen resource/file bounds. | NFR01/05; T02/T05 |
| VER-046 | Journal steps | Crash/duplicate/uncertain commit at every prepare-intent-mutation-completion boundary reconciles honestly. | NFR03/06; T03/T10 |
| VER-047 | Journal tail | Valid truncated chain without trusted high-water authority is detected/restricted, not declared complete. | NFR06; T03/T10 |
| VER-048 | Restore identity | Old tokens/codes/proof siblings/retired guest do not revive after stale DB restore. | NFR06; T01/T10 |
| VER-049 | Restore work | Reconcile uncertain external calls, fences, usage/outbox/file refs instead of blindly repeating old jobs. | NFR03/06; T07/T10 |
| VER-050 | Identity-email privilege | Ordinary notification worker cannot mint a proof; identity-mail worker cannot change roles/passwords. | NOT04; T06 |
| VER-051 | Email sibling race | Reverse delivery and concurrent redemption complete only one stage; resend retains original deadline. | ONB01; I08; T01/T07 |
| VER-052 | Email preview | GET/scanner preview does not consume proof; no raw proof/body in persistent payload/diagnostics. | NOT04; T01/T04 |
| VER-053 | Notification owner | Logout/import/retirement/correction/expiry/disable suppress stale endpoints/targets; delivery is not read/purchase. | NOT01–03; T04/T09 |
| VER-054 | Configuration failure | Unknown mandatory secret/inconsistent policy makes the affected role unready; no arbitrary request path lookup. | NFR01; T02/T11 |
| VER-055 | Shutdown | Stop claims/admission, drain bounded work and preserve uncertainty; ordinary restart does not change recovery generation. | NFR03/06 |
| VER-056 | Observability privacy | No token/profile/label/chat/email or high-cardinality identity labels in sampled output. | NFR02/09; T04/T05 |
| VER-057 | Migration history | Independent DB histories/roles, strict order, immutable applied files and explicit nontransactional failure procedure. | NFR06–08; T02/T10 |
| VER-058 | Rights/artifact integrity | Exact package/model/data versions/licenses/advisories and hashes are reviewed before admission. | BR08; NFR11; T11 |
| VER-059 | OCR/ML/assistant evaluation | Held-out relevant labels, meaningful baseline, citation/abstention rubric and no inflated synthetic-only claims. | BR06; V01–04; T09 |
| VER-060 | Accessibility/UX | Large-text/screen-reader/color-independent uncertainty and recoverable core mobile tasks. | NFR04/08; V06 |
| VER-061 | Budget/recovery claim | No paid mandatory service or unmeasured host-capacity/zero-loss guarantee enters the demo claim. | BR08; NFR12; O04/M05 |

## Evidence record for execution
For each future run record implementation/build/config/schema/model/data versions, environment, steps, expected/actual result, sanitized evidence artifact and limitation. Negative tests and race/failure injection need observable state/effect/accounting assertions, not only a successful HTTP response. Choose quantitative latency/quality/capacity thresholds after baseline measurements and relevant science/privacy review. No threshold is invented here.

## Documentation checks in this pass
Repository source-file policy, valid JSON, relative links, decision/requirement identifiers, balanced fences, meeting-card counts/option lengths/crosswalk, copied-artifact hashes and existing synthetic contract examples are checked as stated in the closeout. The meeting HTML’s interaction logic was checked in a small DOM harness; browser layout/print behavior is not certified. DOCX rendering was visually reviewed across seven pages when prepared.
