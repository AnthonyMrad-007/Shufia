# Shufia

Smart product guide for packaged food and personal-care products, starting in Lebanon.

## Status

Repository foundation only. The Flutter application, Express API, catalogue worker, account system, recommendation model and chatbot are not implemented here. Existing catalogue archives and pipeline work remain separate; see [the integration guide](docs/data/integration.md).

## Layout

| Path | Responsibility |
| --- | --- |
| apps/mobile | Flutter Android client |
| apps/api | Node.js and Express HTTP API |
| services/catalogue-worker | Collection, normalization, ingestion and refresh jobs |
| packages/contracts | Versioned OpenAPI and shared JSON schemas |
| database/migrations | Ordered application database migrations |
| database/seeds | Small synthetic development fixtures only |
| infra | Local infrastructure and deployment configuration |
| docs | Architecture, setup, data rights and operations |
| scripts | Repository maintenance |
| data | Ignored local datasets, quarantine and checkpoints |

## Getting started

1. Clone this repository and use Node.js 22 or newer.
2. Run `npm run repo:check` to check tracked files.
3. Follow [development setup](docs/development.md).
4. Review [catalogue integration](docs/data/integration.md) before moving existing work.

No production deployment, database import, external collection or scheduling is enabled by this scaffold.

## Design and team review

Start with the [documentation index](docs/README.md), [current baseline](docs/planning/current-baseline-v0.4.md), [90 decisions with rationale](docs/planning/decision-register-2026-12-08.md), [BRD/PRD](docs/requirements/brd-v0.4.md) and [architecture specifications](docs/architecture/README.md). The [8 December meeting package](docs/planning/meetings/2026-12-08/README.md) includes 106 questions/291 options plus a reconciliation overlay for earlier AM responses. Approved design, individual attribution, proposals and research holds remain distinct. These documents do not claim implemented functionality or passed scientific/privacy/security review.

## Team workflow

Use short-lived branches such as `feat/barcode-lookup`, `fix/nutrition-units` and `docs/api-contract`. Open pull requests into `main`; have another team member review before merging. Branch protection is recommended but has not been enabled.

## Data and licensing

Code and product data have separate licensing decisions. Read [LICENSE](LICENSE) and [third-party notices](THIRD_PARTY_NOTICES.md). Bulk datasets, personal profiles, private label photos, credentials and database dumps do not belong in Git.
