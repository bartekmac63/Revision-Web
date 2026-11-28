import { PrismaClient } from "@prisma/client";

// ---------------------------------------------------------------------------
// Next.js dev hot-reload safe singleton
// ---------------------------------------------------------------------------
// In production there is only one PrismaClient instance (the module-level one).
// In development, Next.js module hot-reload re-evaluates modules repeatedly,
// which would leak connections. We store the client on `globalThis` to reuse it.

declare global {
  // eslint-disable-next-line no-var
  var __prisma: PrismaClient | undefined;
}

function createClient(): PrismaClient {
  return new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
  });
}

const db: PrismaClient =
  process.env.NODE_ENV === "production"
    ? createClient()
    : (globalThis.__prisma ?? (globalThis.__prisma = createClient()));

export default db;

// ---------------------------------------------------------------------------
// Test helper: isolated Prisma client pointing at a custom DATABASE_URL.
// Use this in Vitest integration tests so each test suite gets its own SQLite file.
// ---------------------------------------------------------------------------
export function createPrismaClient(databaseUrl: string): PrismaClient {
  return new PrismaClient({
    datasources: { db: { url: databaseUrl } },
    log: ["error"],
  });
}
