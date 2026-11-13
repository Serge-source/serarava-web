import { getToken } from 'next-auth/jwt'
import { NextRequest, NextResponse } from 'next/server'

async function isMaintenanceMode(req: NextRequest): Promise<boolean> {
  // Check env var first (instant, no DB needed)
  if (process.env.MAINTENANCE_MODE === '1') return true
  // Check DB flag via internal API to avoid Prisma at Edge
  try {
    const url = new URL('/api/admin/maintenance', req.url)
    const res = await fetch(url.toString(), { next: { revalidate: 30 } })
    if (res.ok) {
      const data = await res.json()
      return !!data.maintenanceMode
    }
  } catch {
    // If DB unreachable, don't block the site
  }
  return false
}

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl

  // Always allow admin, maintenance page, and static files
  const isAdmin = pathname.startsWith('/admin')
  const isMaintenance = pathname === '/maintenance'
  const isApi = pathname.startsWith('/api')
  const isStatic = pathname.startsWith('/_next') || pathname.startsWith('/favicon')

  if (!isAdmin && !isMaintenance && !isApi && !isStatic) {
    const maintenance = await isMaintenanceMode(req)
    if (maintenance) {
      return NextResponse.redirect(new URL('/maintenance', req.url))
    }
  }

  if (pathname === '/admin/login') return NextResponse.next()

  if (isAdmin) {
    const token = await getToken({
      req,
      secret: process.env.AUTH_SECRET,
      cookieName: '__Secure-authjs.session-token',
    })
    if (!token) {
      const loginUrl = new URL('/admin/login', req.url)
      loginUrl.searchParams.set('callbackUrl', pathname)
      return NextResponse.redirect(loginUrl)
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
