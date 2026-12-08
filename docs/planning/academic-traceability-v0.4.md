# Course principles and demonstration evidence

Version v0.4 | Consolidated 8 December 2026 | Asia/Beirut | Design baseline; implementation pending

| Course / principle | Design application | Evidence to produce |
| --- | --- | --- |
| Domain Driven Design | Seven bounded contexts, module-owned rules/data and explicit public ports. | Context map and one cross-module workflow without direct foreign SQL ownership. |
| Object Oriented Design / Programming | Aggregates, immutable value objects, interfaces, composition and dependency direction. | Profile/restriction/session domain rules exercised independently of Express/SQL SDKs. |
| Data Structures | FIFO two-photo queue, alias sets/maps, Redis sorted sets, bounded ranking collections and sequence logs. | Queue/AND/rolling-window correctness and resource bounds, not data-structure names alone. |
| Parallel / Distributed Computing | Independent product/workload jobs, RabbitMQ/outbox/inbox, leases, fences and deterministic lock ordering. | Redelivery, cancellation/finish race, stale worker and response-loss demonstrations. |
| Networks | HTTPS gateway, request/response versus queued receipt, SSE reconnect and new QUERY compatibility. | Actual endpoint/stream traces, backpressure and private service exposure verification. |
| Computer Security | Separate realms, password/passkey/fresh grants, strict inputs, protected journal, least privilege and T01–T11. | Negative authority tests, proof replay, staff recovery and restore-invalidations evidence. |
| Database Design | Two logical stores, typed ownership FKs, revisions, local transactions, independent migrations. | Reviewed ERD/data dictionary, concurrent invariants and migration/recovery checks. |
| Web/API Design | Versioned HTTP/events, validation and safe error semantics behind a mobile-only product. | Contract conformance and gateway/client interoperability; no unrequested public website. |
| UI/UX | Quick explicit onboarding, understandable score/compatibility/unknowns and offline/partial-result recovery. | Task tests, large text, screen reader, error recovery and comparison comprehension. |
| Machine Learning | Actual trained recommendation model, hard eligibility separation and baseline/held-out evaluation. | Training/evaluation lineage and real quality evidence with honest dataset limitations. |
| AI | Grounded read-only Ask Shufia and OCR extraction with explicit uncertainty. | Citation/abstention, label association and prompt-injection/cross-user tests. |
| Systems Integration | Replaceable catalogue/OCR/model/mail adapters with contracts, rights and failure mapping. | AM evidence pack, representative payloads, compatible licenses and actual integration probes. |
| Software Engineering / operations | Requirements/decision traceability, versioned contracts/config, observability and graceful recovery. | Reviewable specifications, reproducible source checks, measured outage/restore evidence. |

This is a mapping to intended evidence, not a claim every course objective has already been implemented or graded. The advisor’s actual rubric may add requirements; no new infrastructure is justified solely by a course label.
