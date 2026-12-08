> **Current contract boundary — 8 December 2026.** Read [HTTP/events/QUERY/SSE](../../docs/architecture/http-contracts-v0.4.md), [current PRD](../../docs/requirements/prd-v0.4.md) and [data design](../../docs/database/schema-design-v0.4.md). Existing JSON fragments/examples below are preserved synthetic design tests, not a complete API, approved scoring formula, live SQL schema or proof of tool interoperability. Research-dependent fields and exact versions remain held.

# Contracts

Versioned OpenAPI specifications and JSON schemas shared by API, mobile and worker integrations. No full OpenAPI, generated clients or implemented API is supplied yet.

## v0.4 design fragments
Prepared 5 December 2026 from the recorded answers. These are proposed structural constraints for [operation state](schemas/operation.v0.4.schema.json), [assessment summary](schemas/assessment-summary.v0.4.schema.json) and [declaration domains](schemas/declaration-domain.v0.4.schema.json).
Read [HTTP/SSE design](../../docs/planning/http-sse-design-v0.4.md) and [decision reconciliation](../../docs/planning/decision-reconciliation-v0.4.md). Scoring method, privacy/lifecycle, operational values and complete request contracts remain open.
The available-score fixture is hypothetical syntax only; no scale, method or scientific claim is approved.

## Optional development validation
With Python 3 and a locally available jsonschema supporting Draft 2020-12:
```sh
python3 packages/contracts/tests/check_design_fragments.py
```
This development-only validator was available in the preparation environment. It is not added as an application dependency, pinned in this repository or run by the current foundation-only CI. Dependency pinning/license review and CI integration are separate work.
Fixtures are invented and contain no real profiles. Schema validation cannot prove ownership, actual input sufficiency, reviewed evidence, source rights, retention, quota semantics or deployment security.
