import type { PrismaClient } from '@prisma/client'

const g = globalThis as unknown as { _prisma?: PrismaClient; _migrated?: boolean }

// Async so dynamic imports work in both CJS and ESM/Turbopack runtimes.
// serverExternalPackages in next.config.ts keeps these out of the bundle.
export async function getDb(): Promise<PrismaClient> {
  if (!g._prisma) {
    const { PrismaPg } = await import('@prisma/adapter-pg')
    const { PrismaClient: PC } = await import('@prisma/client')
    const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! })
    g._prisma = new PC({ adapter }) as PrismaClient
  }

  // Ensure the PageContent table exists — the startup CLI migration may have failed.
  if (!g._migrated) {
    g._migrated = true
    try {
      await (g._prisma as unknown as { $executeRawUnsafe: (s: string) => Promise<unknown> })
        .$executeRawUnsafe(
          `CREATE TABLE IF NOT EXISTS "PageContent" ("key" TEXT PRIMARY KEY, "data" JSONB NOT NULL)`
        )
    } catch {
      // Table already exists or DB not ready — ignore
    }
  }

  return g._prisma
}
