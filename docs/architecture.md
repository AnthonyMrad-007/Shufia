# Architecture

Flutter calls the Express API. The API owns authorization and application access. PostgreSQL is the persistent authority. Redis holds disposable cache and rate-limit state. A separate catalogue worker performs approved background collection and imports.

User account/allergy/history access and catalogue publication use separate boundaries. External catalogue providers never receive private profiles for lookup.

The mobile client must not connect directly to PostgreSQL or hold provider secrets. The worker and API use separate runtime configuration. Keep catalogue provenance, source versions, license restrictions, conflicting variants and review state.

This is the agreed direction, not a claim that these components are implemented. Add architecture decisions under docs/adr when choices are made.
