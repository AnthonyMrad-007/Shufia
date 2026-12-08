# Dedicated identity email issuance

Version v0.4 | Consolidated 8 December 2026 | Asia/Beirut | Design baseline; implementation pending

Status: accepted design direction in NK’s later architecture pass; implementation pending. Exact per-message approval dates are not invented.

## Decision
Separate identity-email.jobs with narrow dispatch-time proof issuance, verifier-before-send and atomic sibling-stage redemption.

## Reasoning and alternatives
Ordinary notification workers cannot issue proofs. Raw proof exists in RAM/mail, never saved body/outbox/receipt. Multiple uncertain emails may arrive without duplicate account completion.

## Trace and boundaries
Read [the detailed specification](../architecture/identity-email-v0.4.md) and [the consolidated decision register](../planning/decision-register-2026-12-08.md). No runtime dependency, database, infrastructure or external service is installed by this ADR. AM-dependent scientific/data/provider fields and unmeasured policy values remain held.
