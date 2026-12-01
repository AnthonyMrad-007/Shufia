# Checkpoints and recovery

A long-running data job should record input source/release, checksums, adapter version, completed batches, database transaction state, counters, failures and exact resume commands.

Keep checkpoints and data in durable storage outside Git. Track only reviewed small references in data/manifests. Never publish credential-bearing URLs or raw private logs.

Before pausing, finish or roll back the current transaction, atomically save the checkpoint and verify its durable copy. A chat summary or temporary workspace path alone is not a backup.
