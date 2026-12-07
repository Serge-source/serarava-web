import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { getDb } from '@/lib/db'

export const dynamic = 'force-dynamic'

const KEY = 'site-images'

export async function GET() {
  try {
    const db = await getDb()
    const row = await db.pageContent.findUnique({ where: { key: KEY } })
    return NextResponse.json(row?.data ?? {})
  } catch (e) {
    console.error('[site-images GET]', e)
    return NextResponse.json({})
  }
}

export async function POST(req: NextRequest) {
  try {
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
  } catch (e) {
    console.error('[site-images POST]', e)
    return NextResponse.json({ error: String(e) }, { status: 500 })
  }
}
