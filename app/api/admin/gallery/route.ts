import { NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/app/api/auth/[...nextauth]/route'

export const dynamic = 'force-dynamic'

const KEY = 'gallery'

export async function GET() {
  try {
    const db = await (await import('@/lib/db')).getDb()
    const row = await db.pageContent.findUnique({ where: { key: KEY } })
    return NextResponse.json(row?.data ?? [])
  } catch (e) {
    console.error('[gallery GET]', e)
    return NextResponse.json([])
  }
}

export async function POST(req: Request) {
  const session = await getServerSession(authOptions)
  if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  try {
    const items = await req.json()
    const db = await (await import('@/lib/db')).getDb()
    await db.pageContent.upsert({
      where: { key: KEY },
      update: { data: items },
      create: { key: KEY, data: items },
    })
    return NextResponse.json({ ok: true })
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e)
    console.error('[gallery POST]', msg)
    return NextResponse.json({ error: msg }, { status: 500 })
  }
}
