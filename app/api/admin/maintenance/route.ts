import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { enabled } = await req.json()

  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ error: 'No database configured' }, { status: 503 })
  }

  try {
    const db = await (await import('@/lib/db')).getDb()
    await db.property.upsert({
      where: { id: 'main' },
      update: { maintenanceMode: !!enabled },
      create: { id: 'main', maintenanceMode: !!enabled, updatedAt: new Date() },
    })
    return NextResponse.json({ ok: true, maintenanceMode: !!enabled })
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 })
  }
}

export async function GET() {
  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ maintenanceMode: false })
  }
  try {
    const db = await (await import('@/lib/db')).getDb()
    const prop = await db.property.findUnique({ where: { id: 'main' } })
    return NextResponse.json({ maintenanceMode: prop?.maintenanceMode ?? false })
  } catch {
    return NextResponse.json({ maintenanceMode: false })
  }
}
