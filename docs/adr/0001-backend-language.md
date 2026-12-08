# Backend language

Version v0.4 | Consolidated 8 December 2026 | Asia/Beirut | Design baseline; implementation pending

Status: accepted by NK (6 December 2026), implementation pending.

## Decision and reason
Use TypeScript for new Express/Node application/domain code. Plain JavaScript was considered but not chosen. Compile-time checks help module/DTO consistency; runtime validation remains mandatory for JSON, provider responses, configuration and model input. Type safety is not scientific correctness or input trust.

The submitted proposal fixed Express/Node but not the source language; preserve its private original. Existing catalogue code is not rewritten merely to satisfy a new application language: review actual code/rights/build/migrations first. Exact compiler/runtime/package versions remain admission/compatibility decisions.

See [domain structure](../architecture/domain-structure-v0.4.md), [contracts](../architecture/http-contracts-v0.4.md) and [DEC register](../planning/decision-register-2026-12-08.md). No compiler dependency or working backend is created here.
