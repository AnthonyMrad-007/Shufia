# Database

Shared versioned migrations live in migrations; synthetic development fixtures live in seeds. PostgreSQL is the planned persistent store. No application schema is initialized by this scaffold. Coordinate catalogue schema ownership with services/catalogue-worker before integrating existing migrations.
