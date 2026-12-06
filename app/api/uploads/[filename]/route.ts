import { NextRequest, NextResponse } from 'next/server'
import { readFile } from 'fs/promises'
import { join, basename } from 'path'

export const dynamic = 'force-dynamic'

const TYPES: Record<string, string> = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  gif: 'image/gif',
}

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ filename: string }> }
) {
  const { filename } = await params
  // Prevent path traversal
  const safe = basename(filename)
  const filePath = join(process.cwd(), 'public', 'uploads', safe)
  try {
    const buffer = await readFile(filePath)
    const ext = safe.split('.').pop()?.toLowerCase() ?? 'jpg'
    return new NextResponse(buffer, {
      headers: {
        'Content-Type': TYPES[ext] ?? 'image/jpeg',
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    })
  } catch {
    return new NextResponse('Not found', { status: 404 })
  }
}
