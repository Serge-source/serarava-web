import type { PrismaClient } from '@prisma/client'

const g = globalThis as unknown as { _prisma?: PrismaClient }

// Async so dynamic imports work in both CJS and ESM/Turbopack runtimes.
// serverExternalPackages in next.config.ts keeps these out of the bundle.
export async function getDb(): Promise<PrismaClient> {
  if (!g._prisma) {
    const { PrismaPg } = await import('@prisma/adapter-pg')
    const { PrismaClient: PC } = await import('@prisma/client')
    const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! })
    g._prisma = new PC({ adapter }) as PrismaClient
  }
  return g._prisma
}
