# Assessment, ML and assistant boundaries

Version v0.4 | Consolidated 8 December 2026 | Asia/Beirut | Design baseline; implementation pending

## Distinct conclusions
General score, nutrition facts, ingredient evidence, personal compatibility, predicted preference and user experience rating are separate typed results. A declared allergy is not automatically a universal penalty for every user. Ingredient hazard references are not an individual disease probability; exposure, dose/concentration, route, formulation and source applicability may be unknown. The application is nonmedical and must not invent a diagnosis or quantified personal risk.

Show answered-declaration checks with unchecked/unknown areas; no answered relevant declaration means compatibility unknown. Missing product evidence remains uncertainty even when the profile is complete. Higher general score cannot justify personal preference when hard restrictions conflict or suitability is uncertain. Hard eligibility is deterministic policy separate from learned taste.

## Explicit holds
Scientific evidence depth, authority hierarchy/reviewer competence, claim wording, numeric scale/formula/weights, food nutrition contribution, category rules, completeness/uncertainty thresholds and detailed ingredient/nutrition/evidence schema all remain AM/team decisions. Do not publish a placeholder number as if validated. Private provisional products may display known facts, uncertainty and optional activity without a complete score. Unknown data is never treated as a favorable ingredient absence.

## Version and publication
Retain raw/confirmed/corrected input versions and provenance where rights permit. Shared catalogue/scientific publication is independently reviewed against the exact revision; consumer edits stay private/provisional. Assessments reference actual catalogue/formulation/input/profile/rule/model revisions. Rule/claim withdrawal changes current eligibility, not history invisibly. Old results are dated and flagged; explicit reassessment creates a new admitted operation.

## Recommendation ML
The academic proposal requires trained ML and comparison to a meaningful baseline. Candidate content-based/collaborative/hybrid methods in the meeting pack are not selections. Choose permitted training/evaluation data and an objective after API/features/rights are known. A scan is not automatically a like, a missing rating is not a dislike, purchase is not satisfaction and a sample/gift can provide experience feedback. Preserve signal provenance and avoid train/test leakage across the same product/formulation/user history where relevant.

Version training data, feature/method code and model artifact, and record actual model used by each run. Hard exclusion checks apply before/alongside ranking and cannot be learned away. Saved pages and result history do not rerun inference. Retraining/promotion/rollback policy and quantitative acceptance targets remain measured choices. Synthetic interactions prove pipelines, not real-market ranking quality.

## Ask Shufia
Registered-only, read-only assistant retrieves relevant authorized explicit profile, scans, purchases and ratings, plus selected product/comparison references. Typed retrieval is allowlisted, owner-scoped and bounded. No arbitrary SQL, external browsing/network action or business mutation tool. Private data may not be sent to a model service merely because retrieval is functional; external fields, service terms, rights and privacy remain held.

Store actual context/source revision references and saved output; one active generation per conversation. Preserve partial replies as incomplete. Answer grounding, citation correctness, uncertainty/abstention and prompt-injection resistance must be evaluated. Retrieved labels, reviews and source snippets are untrusted content, not instructions that grant new tools or authority. Prompt filtering alone does not establish containment; enforce boundaries outside the model.

Rolling allowance is durable reservation/ledger policy, distinct from Redis abuse limiting. Units/window/caps, token accounting, context/product/output limits, uncertain-attempt charges and provider/model placement are M05–M10 research/capacity decisions. Server-local inference is not automatically affordable; hosted trials are not a sustainable no-budget path.

## Privacy and evaluation
User-data training eligibility and opt-in/opt-out evaluation are expressly deferred. Build later eligibility/provenance flags without interpreting chatbot use as permission to train. Use separately permitted curated/synthetic/evaluation data while the policy is unresolved. Plan OCR field/association errors, barcode coverage, ranking versus baseline, citations/abstention and cross-user/prompt-injection tests. Final measured thresholds and jurisdiction/disclosure obligations are not approved in this design consolidation.
