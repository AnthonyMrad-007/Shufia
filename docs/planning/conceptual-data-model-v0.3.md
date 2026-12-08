> **Historical / superseded detail — 8 December 2026.** Original conceptual draft is preserved, not final physical SQL. See [current specification](../database/schema-design-v0.4.md). The original text below is retained for traceability, not new approval.

# Shufia conceptual data and ownership model

Version v0.3 | Prepared 3 December 2026 at 00:29 EET (UTC+02:00) | NK, AM and CS

Status: architectural proposal for team review. These are conceptual records/references, not SQL tables, final cardinalities, indexes or migration DDL. All A–G decisions remain deferred.

## Scope
Separate identity, shared catalogue/evidence, principal-owned activity and durable operations. A principal is an ownership abstraction; it does not choose consumer-account linking, guest conversion or staff provisioning policy.
Some relationships below are stable concepts from approved features; their physical representation and lifecycle need review. No schema is safe for unrestricted implementation merely because it appears here.

## Candidate entity ownership
| Candidate record | Module/write owner | References/content | Scope and decision dependency |
| --- | --- | --- | --- |
| Principal | Identity/access | Guest, consumer or staff ownership reference | Credential/linking/transition details C1–C5/F1 |
| Authentication identity and session | Identity/access | Provider reference, credential verifier where applicable, assurance and revocation | C5/F1/G1; no consumer-to-staff privilege inheritance |
| Staff capability grant | Identity/access | Staff principal, capability, grant/revoke provenance | Capability families approved; provisioning F1 |
| Profile revision and declaration | Profiles | Principal, revision, per-domain status, declared terms | C2/C3/A3/A4; not answered differs from none |
| Import attempt | Profiles | Guest and consumer references, conflict/resolution and commit references | C3/C4; not an email-based merge |
| Product | Catalogue | Reviewed identity, market/context, identifiers and grouping references | G2; identifier ambiguity preserved |
| Formulation revision | Catalogue | Product, label/ingredients/nutrition/source references | A1/A2/A5/G2 |
| Ingredient concept and label occurrence | Catalogue | Canonical term/aliases versus literal label text and order | Ambiguity/mapping status retained |
| Source and source observation | Catalogue/evidence | Provider/release/record identifier, retrieval/provenance/rights references | AM research, G1–G4; catalogue observations are not reviewed scientific claims |
| Evidence claim revision | Evidence | Ingredient/applicability, supporting source passages, status/reviewer reference | A1/A5/F1; publication workflow unresolved |
| Rule/method version | Evidence/assessment | Versioned scoring/compatibility method reference | A1–A6; formula not selected |
| Photo/upload | Captures | Owning principal, private storage reference and lifecycle metadata | B1/B2/B5; uploaded-image retention distinct from pending-photo expiry |
| Product capture and capture input | Captures | Product-region/photo associations, provisional identity and confirmation references | B2 open: do not enforce one photo equals one product |
| Extraction revision | Captures | Literal output, field uncertainty, model and confirmation provenance | B1/A5; private correction separate from shared publication |
| Scan | Activity | Owner, target snapshot/capture reference, scan time | Scanning is not purchase; exact links D4 |
| Purchase | Activity | Owner, product/provisional target, calendar purchase date | Repeat events separate; no store/price; D3/D4 |
| Use status and experience feedback | Feedback | Owner, product/formulation reference, criteria/version, 1–5 ratings and current review | Tried without purchased approved; identity/visibility D3/G3 |
| Assessment execution/result | Assessment | Owner, input snapshot/profile/rule/evidence/model references | A1–A6/D2; not an unconditional numerical score |
| Comparison/recommendation execution | Discovery | Owner/context, product inputs, output/provenance references | D1/A4/A6; grouping/eligibility/ranking unresolved |
| Conversation/message/citation | Assistant | Consumer owner, selected products, retrieved context, answer/evidence references | Read-only; D5/G1 context/usage/lifecycle |
| Notification intent/delivery | Governance/application owner | Target principal, trigger reference, purpose, outcome/deduplication reference | E1–E3; no fixed schedule interpretation selected |
| Operation/job/attempt | Processing | Owner/resource, command, lease/attempt/result references | B4/B5/F3; durable status independent of delivery transport |
| Idempotency/outbox record | Processing/platform | Actor, concrete command/target, request digest and downstream work | Retention G1; not only Redis state |
| Audit event/privacy request/aggregate | Governance | Authorized action references, lifecycle request or bounded aggregate result | F1/F2/G1; no blanket retention or raw-history access |

## Relationship views
These show conceptual references. They deliberately avoid cardinalities on policy-dependent photo/import/review relationships.

```mermaid
flowchart TB
    P["Consumer or guest principal"] --> V["Profile revisions"]
    P --> H["Owned scan and purchase records"]
    P --> F["Owned experience feedback"]
    V --> A["Assessment input references"]
    H --> A
```

```mermaid
flowchart TB
    P["Product"] --> V["Formulation revisions"]
    V --> I["Literal and normalized ingredients"]
    S["Source observations"] --> V
    E["Reviewed evidence claims"] --> I
```

```mermaid
flowchart TB
    U["Owned photos"] -. "Association policy pending B2" .-> C["Product captures"]
    C --> X["Extraction revisions"]
    X --> A["Assessment input"]
    A --> R["Result and provenance"]
```

## Reference integrity proposal
Private cross-references must agree on authorized owner, not merely contain valid IDs. A formulation reference must belong to its product; an assessment's profile must belong to the consumer/guest owner; citations resolve through authorized handlers. Staff identity cannot be substituted as consumer ownership just because email matches.
A row-level ownership field is not a complete authorization strategy. API/use-case checks are required; database constraints/roles and possible additional enforcement need a physical design.
Provisional-to-shared identity reconciliation must preserve the distinction between deduplicating a reference and deleting genuine repeat activity. D3 decides collisions.
Content versions are evidence of what was used, not permission to retain personal information forever. Lifecycle rules remain G1.

## Cardinalities explicitly not finalized
Photo/product capture associations B2; queue/job handoff B5; guest/account import C3/C4; account identity links C5; comparison slots D1; current-review/formulation mapping D3; scan/purchase/use links D4; conversation context D5; notification deduplication E1/E2.
The conceptual model can support candidate joins for these relationships, but final uniqueness/nullability/cascade rules wait for team outcomes.

## What a physical design must add
SQL types and keys, uniqueness/foreign-key rules, owner-aware access strategy, indexes based on workload, transaction boundaries, concurrency/revision checks, encrypted storage configuration, migrations and backfill plans, retention/deletion/backup interactions and synthetic contract fixtures. No migration is generated by this sprint.
