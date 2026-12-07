import type { PrismaClient } from '@prisma/client'

const g = globalThis as unknown as { _prisma?: PrismaClient }

function getClient(): PrismaClient {
  if (!g._prisma) {
    // Use require so Turbopack treats these as runtime-external, not bundled.
    // serverExternalPackages in next.config.ts must list these packages too.
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { PrismaPg } = require('@prisma/adapter-pg')
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { PrismaClient: PC } = require('@prisma/client')
    const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! })
    g._prisma = new PC({ adapter })
  }
  return g._prisma!
}

// Proxy defers client creation until first use — nothing runs at module evaluation time.
export const db: PrismaClient = new Proxy({} as PrismaClient, {
  get(_target, prop) {
    const client = getClient()
    const value = (client as unknown as Record<string | symbol, unknown>)[prop]
    if (typeof value === 'function') return (value as Function).bind(client)
    return value
  },
})
