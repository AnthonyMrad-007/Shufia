# Business requirements

Version v0.4 | Consolidated 8 December 2026 | Asia/Beirut | Design baseline; implementation pending

Status: approved business-direction consolidation from the proposal and NK design approvals, with AM-specific choices attributed in source reconciliation. It is not a market validation, legal opinion or final scientific methodology.

## Problem and intended value
Consumers shopping for packaged food and personal care need to understand ingredients, relevant nutrition and how known facts interact with their own stated restrictions. Shufia answers “what is in this and what does it mean for my declared context?” with provenance and limits, then helps compare same-purpose alternatives. Store-stock integration is an extension point; ordering, prices and store transactions are not core scope.

## Stakeholders and scope
NK, AM and CS form the team; AM owns API/source discovery research. Consumers, pseudonymous guests, invited staff contributors/reviewers/administrators and the advisor have distinct needs. Android consumer and a separate admin mobile package, English UI and bounded food/hygiene coverage are the demonstration boundary. Arabic UI and store-stock integrations are optional/later. Medical/prescription products are excluded; AM additionally excludes supplements in his scope response. Borderline categories and target-market/age policies require explicit review.

## Requirements
| ID | Outcome | Required behavior | Trace | Validity boundary |
| --- | --- | --- | --- | --- |
| BR01 | Explain product contents | Return sourced ingredients and nutrition where relevant, a distinguishable general numeric assessment when method/data permit, personal compatibility and high-importance findings. | SCN01–05; DISC01–04; NFR10 | Known facts, uncertainty and evidence remain inspectable; missing inputs never imply a safe product. |
| BR02 | Explicit personalization | Use declared allergies/restrictions/preferences with none/unanswered distinctions, gated conflict resolution and versioned profile edits. | ONB01–08; PRF01–03 | A declared restriction cannot be overridden by learned preference or general score. |
| BR03 | Useful alternatives and feedback | Support same-purpose comparison, For You/similar discovery, purchase/use history and optional registered category feedback without confusing opinion with science. | ACT01–05; FBK01–04; DISC01–09 | Repeat purchases stay distinct; gifts/samples may be rated. Public visibility/moderation remains held. |
| BR04 | Separate authority and private data | Separate guest/consumer/staff ownership and sessions; support proof-bound optional guest import and limited aggregate analysis. | ONB; SES; ADM; NFR01–02 | Staff email equality grants nothing; no private histories by default. Geography/cohort/retention/legal policies remain open. |
| BR05 | Durable distributed behavior | Acknowledge committed work, execute separately, resume results and protect logical effects under retries, cancellation, outage and restoration. | QUE; ASK; NFR03; NFR06 | No false exactly-once external inference or zero-loss host recovery guarantee. |
| BR06 | Actual AI, ML and integration | Implement barcode/OCR and real source contracts, trained ranking compared to baseline, and retrieval-grounded read-only Ask Shufia. | SCN; DISC07; ASK01–09; V01–V05 | Evaluate held-out labels, ranking, citations/abstention and boundary abuse; synthetic tests alone do not prove market value. |
| BR07 | Maintainable product architecture | Apply DDD/OOP boundaries and explicit contracts with modular API/workers, two logical databases and replaceable adapters. | NFR07–08; ADRs; domain-structure | Do not create a microservice per domain merely to demonstrate distribution; future store stock adapters do not imply ordering now. |
| BR08 | Rights and sustainable costs | Use eligible open-source technology and separately permitted data/models with no mandatory spend beyond domain/server. | NFR11–12; G09; O06 | Exact release/edition/weights/data rights and operational capacity must be demonstrated; free trial is insufficient. |
| BR09 | Academic traceability and review | Provide official requirements/design, database/contract/pseudocode structures, security/threat/recovery plans and evidence, with attributed decisions and holds. | All PRD groups; verification matrix | Demo installable builds precede store distribution/launch. Final date 16 April 2027 is retained; no invented past milestone completion. |

## Success and limits
Success means observable task completion and requirement evidence, not technology-name coverage alone. Numeric performance/quality targets need measured baselines. Do not describe product hazard references as an individual diagnosis, a high general score as allergy clearance, usage analytics as market share without a denominator, or a written threat model as passed security testing.

The [PRD](prd-v0.4.md), [decision register](../planning/decision-register-2026-12-08.md) and [meeting package](../planning/meetings/2026-12-08/README.md) identify concrete requirements and unresolved selection gates. The official release remains blocked on real data rights, scientific scope, privacy/legal policies and capacity evidence where applicable.
