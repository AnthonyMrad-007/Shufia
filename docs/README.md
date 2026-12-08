# Shufia documentation index

Version v0.4 | Consolidated 8 December 2026 | Asia/Beirut | Design baseline; implementation pending

Start with the current baseline, decision register and source reconciliation. This is detailed design consolidation, not working software, passed security testing or scientific/legal approval. The official document family remains v0.4 in the repository; the already prepared meeting files retain v0.3 and their 8 December date rather than being silently relabeled.

| Document | Path | Contents |
| --- | --- | --- |
| Requirements | [brd-v0.4.md](requirements/brd-v0.4.md) | Business problem/outcomes, BR01–BR09 and validity limits |
| Product specification | [prd-v0.4.md](requirements/prd-v0.4.md) | 80 functional/NFR requirements and acceptance intent |
| Decision rationale | [decision-register-2026-12-08.md](planning/decision-register-2026-12-08.md) | 90 attributed decisions/holds and why they were chosen |
| Source reconciliation | [source-reconciliation-2026-12-08.md](planning/source-reconciliation-2026-12-08.md) | Precedence, supersession, AM-only directions and historical context |
| Current baseline | [current-baseline-v0.4.md](planning/current-baseline-v0.4.md) | One concise current product/architecture entry point |
| Architecture map | [README.md](architecture/README.md) | Runtime, domain, session, job, HTTP, data and AI specifications |
| Database design | [schema-design-v0.4.md](database/schema-design-v0.4.md) | Stable field/ownership/entity/constraint design; research-sensitive schema held |
| Migration policy | [migration-policy-v0.4.md](database/migration-policy-v0.4.md) | Independent histories, controlled runner and compatibility |
| Critical pseudocode | [pseudocode-v0.4.md](design/pseudocode-v0.4.md) | Acceptance, refresh, import, worker/cancel, purchase, email, SSE and restore |
| Security plans | [security-plans-v0.4.md](security/security-plans-v0.4.md) | Network/server/application/AI plans and explicit verification boundary |
| Threat model | [threat-model-v0.4.md](security/threat-model-v0.4.md) | T01–T11, controls, evidence and residual risks |
| Security journal | [security-journal-v0.4.md](security/security-journal-v0.4.md) | Protected server append protocol and rollback resistance |
| Operations/recovery | [recovery-v0.4.md](operations/recovery-v0.4.md) | Dependency failure matrix, backups and restore ordering |
| Runtime policy | [runtime-policy-v0.4.md](operations/runtime-policy-v0.4.md) | Typed config/secrets, Redis, observability and shutdown |
| Verification | [verification-matrix-v0.4.md](architecture/verification-matrix-v0.4.md) | 61 planned runtime/security/quality scenarios; not executed |
| Academic traceability | [academic-traceability-v0.4.md](planning/academic-traceability-v0.4.md) | Course concepts mapped to actual design and evidence |
| Team meeting | [README.md](planning/meetings/2026-12-08/README.md) | v0.3 Word/HTML/Markdown package plus source-aware reconciliation |
| ADR index | [README.md](adr/README.md) | Ten accepted architecture directions; exact versions/holds remain explicit |
| Closeout | [consolidation-closeout-2026-12-08.md](planning/consolidation-closeout-2026-12-08.md) | Scope, checks, publishing and outstanding work |

## Read by role
NK/AM/CS: baseline → source reconciliation → meeting overlay/workbook → decision register. Implementers: PRD → domain/runtime → data/HTTP/jobs/identity → pseudocode → threat/recovery → planned verification. Scientific/data reviewers: AM responses/rights → assessment/ML boundaries → held decisions. No recommendation in the workbook is an automatic team approval.
