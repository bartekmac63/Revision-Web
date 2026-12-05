---
name: revision-prisma
description: Change Revision Web's Prisma SQLite schema, curriculum data, seed flow, or database tests. Use for model changes, seed updates, and query work that needs real SQLite coverage.
---

# Revision Web Prisma

- Read `prisma/schema.prisma`, the affected queries, and the database tests before changing models. Reuse the shared client in `src/lib/db.ts` for application queries.
- Use `src/lib/constants.ts` for curriculum vocabulary and guards. Check fixtures in `prisma/curriculum-data.ts` and the CLI entry point in `prisma/seed.ts` when changing seed behavior. Preserve stable identifiers and make repeated seed runs safe.
- Follow `src/lib/__tests__/db.test.ts` for integration tests. Use a temporary SQLite file, run `prisma db push --skip-generate` against its explicit `DATABASE_URL`, and pass that URL to `createPrismaClient`. Disconnect the client and remove the temporary directory during teardown.
- Regenerate the Prisma client after schema changes. Verify affected database and seed suites before running `npm run check`.
