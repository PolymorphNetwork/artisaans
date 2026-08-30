import { NextResponse, type NextRequest } from 'next/server'
import { jwtVerify } from 'jose'
import { ROLE_HOME, type JwtClaims, type Role } from '@artisaans/shared'

const SECRET = new TextEncoder().encode(process.env.AUTH_JWT_SECRET ?? 'devsecret_change_me')
const API_URL = process.env.API_URL ?? 'http://localhost:4000'
const SESSION_COOKIE = process.env.SESSION_COOKIE ?? 'artisaans_session'
const REFRESH_COOKIE = process.env.REFRESH_COOKIE ?? 'artisaans_refresh'

// Public marketing surface — served to everyone, no session required.
const PUBLIC_PREFIXES = ['/login', '/resume', '/blog', '/about', '/pricing']

// Authenticated areas and the single role allowed in each.
const ROLE_BY_PREFIX: { prefix: string; role: Role }[] = [
  { prefix: '/admin', role: 'admin' },
  { prefix: '/dashboard', role: 'business' },
  { prefix: '/home', role: 'artisan' },
  { prefix: '/opportunities', role: 'artisan' },
  { prefix: '/applications', role: 'artisan' },
  { prefix: '/profile', role: 'artisan' },
]

const cookieOpts = {
  httpOnly: true,
  sameSite: 'lax' as const,
  secure: process.env.NODE_ENV === 'production',
  path: '/',
}

function isUnder(pathname: string, prefix: string) {
  return pathname === prefix || pathname.startsWith(prefix + '/')
}

async function decode(token?: string): Promise<JwtClaims | null> {
  if (!token) return null
  try {
    const { payload } = await jwtVerify(token, SECRET)
    return payload as unknown as JwtClaims
  } catch {
    return null
  }
}

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl

  const rule = ROLE_BY_PREFIX.find(({ prefix }) => isUnder(pathname, prefix))
  const isPublic = pathname === '/' || PUBLIC_PREFIXES.some((p) => isUnder(pathname, p))

  // Public route and not a guarded area → nothing to check.
  if (isPublic && !rule) return NextResponse.next()

  let claims = await decode(req.cookies.get(SESSION_COOKIE)?.value)
  let refreshed: { accessToken: string; refreshToken: string } | null = null

  // Optimistic refresh: access token gone/expired but a refresh token is present.
  if (!claims) {
    const refreshToken = req.cookies.get(REFRESH_COOKIE)?.value
    if (refreshToken) {
      try {
        const res = await fetch(`${API_URL}/auth/refresh`, {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ refreshToken }),
          cache: 'no-store',
        })
        if (res.ok) {
          refreshed = (await res.json()).data
          claims = await decode(refreshed!.accessToken)
        }
      } catch {
        // fall through to the /login redirect
      }
    }
  }

  if (!claims) {
    if (isPublic) return NextResponse.next()
    const url = req.nextUrl.clone()
    url.pathname = '/login'
    url.search = `?next=${encodeURIComponent(pathname)}`
    return NextResponse.redirect(url)
  }

  if (rule && claims.role !== rule.role) {
    return NextResponse.redirect(new URL(ROLE_HOME[claims.role], req.url))
  }

  const response = NextResponse.next()
  if (refreshed) {
    response.cookies.set(SESSION_COOKIE, refreshed.accessToken, { ...cookieOpts, maxAge: 60 * 15 })
    response.cookies.set(REFRESH_COOKIE, refreshed.refreshToken, { ...cookieOpts, maxAge: 60 * 60 * 24 * 7 })
  }
  return response
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'],
}
