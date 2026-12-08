> **Scaffold boundary — 8 December 2026.** Existing local setup is the original foundation, not the full approved AppDB/CatalogueDB, RabbitMQ, worker, security or recovery topology. Read the [current documentation index](README.md). Exact runtime/dependency versions and rights require review before use; no production readiness is implied.

# Development setup

## Prerequisites

Node.js 22+, Git and, for local infrastructure, Docker with Compose. Flutter SDK is needed only when initializing the mobile component.

## Foundation check

Run `npm run repo:check` from the root. There are no installed runtime dependencies or working application services yet.

## Local infrastructure

Copy `.env.example` to `.env` and replace POSTGRES_PASSWORD with a unique local value.

From the root:
```sh
docker compose --env-file .env -f infra/compose.yaml config --quiet
docker compose --env-file .env -f infra/compose.yaml up -d
docker compose --env-file .env -f infra/compose.yaml down
```

Database and Redis ports are bound only to 127.0.0.1. The volumes survive ordinary shutdown. Do not use `down -v` unless you intend to erase local stores. This Compose configuration is for development; no TLS, backups, application migrations or production deployment is configured.

## Mobile initialization

The mobile directory is reserved, not a generated Flutter project. Initialize it with the team-selected Flutter SDK, preserving its README and structure. Decide the application identifier before generation. Do not claim Flutter build coverage until pubspec, generated Android files and actual app code exist.

## Components

Add Express dependencies and startup scripts to apps/api when implementing the API. Bring the recovered catalogue pipeline into services/catalogue-worker using docs/data/integration.md. Contract definitions belong in packages/contracts.
