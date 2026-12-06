import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'

export const dynamic = 'force-dynamic'

const KEY = 'site-images'

// Lazy import so PrismaClient is never instantiated at build time
async function getDb() {
  const { db } = await import('@/lib/db')
  return db
}

export async function GET() {
  try {
    const db = await getDb()
    const row = await db.pageContent.findUnique({ where: { key: KEY } })
    return NextResponse.json(row?.data ?? {})
  } catch {
    return NextResponse.json({})
  }
}

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await req.json()
  const db = await getDb()
  const row = await db.pageContent.upsert({
    where: { key: KEY },
    update: { data: body },
    create: { key: KEY, data: body },
  })
  return NextResponse.json(row.data)
}
