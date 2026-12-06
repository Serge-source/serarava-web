import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/auth'
import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'

export async function POST(req: NextRequest) {
  const session = await auth()
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const formData = await req.formData()
  const file = formData.get('file') as File | null
  if (!file) return NextResponse.json({ error: 'No file' }, { status: 400 })

  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
  if (!allowedTypes.includes(file.type)) {
    return NextResponse.json({ error: 'Only JPEG, PNG, WebP and GIF are allowed' }, { status: 400 })
  }

  const maxSize = 8 * 1024 * 1024 // 8 MB
  if (file.size > maxSize) {
    return NextResponse.json({ error: 'File must be under 8 MB' }, { status: 400 })
  }

  const bytes = await file.arrayBuffer()
  const buffer = Buffer.from(bytes)

  // Sanitise filename
  const ext = file.name.split('.').pop()?.toLowerCase() ?? 'jpg'
  const name = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`

  try {
    const uploadsDir = join(process.cwd(), 'public', 'uploads')
    await mkdir(uploadsDir, { recursive: true })
    await writeFile(join(uploadsDir, name), buffer)
  } catch (err) {
    console.error('[upload] filesystem error:', err)
    return NextResponse.json({ error: 'Failed to save file — storage may be read-only' }, { status: 500 })
  }

  return NextResponse.json({ url: `/api/uploads/${name}` })
}
