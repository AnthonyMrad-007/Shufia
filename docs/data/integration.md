# Integrating existing catalogue work

The expanded catalogue and ingestion checkpoint remain separate from this repository scaffold. No data archives have been imported or replaced.

1. Recover the latest code/checkpoint and read its RESUME_HERE.md, README, manifests and rights registers. Do not silently substitute the earlier 500-record package for newer work.
2. Preserve a checksum-backed copy of the recovered package before restructuring.
3. Move Node pipeline code into services/catalogue-worker, preserving its license, module imports, tests, lockfile and source configuration.
4. Retain pipeline-specific migrations with the worker initially. Promote shared catalogue migrations into database/migrations only after checking migration order, schema ownership and history. Do not run the same migrations through two owners.
5. Place versioned provider adapters, normalization and import code with the worker. Keep API routes under apps/api; document any existing endpoint behavior before moving it.
6. Keep payloads, raw responses, checkpoints, quarantine and database stores outside Git under data or configured external storage. Track only reviewed non-sensitive manifests and checksums.
7. Audit archives and manifests for credentials, personal information and local machine details before publishing any metadata.
8. Verify repeat imports, changed-record history, provenance and barcode lookup before declaring integration complete.

Previously produced data archive names do not prove current contents, successful ingestion or complete recovery. Obtain current counts from verified manifests/database queries.
