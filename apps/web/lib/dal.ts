import { cache } from 'react'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { jwtVerify } from 'jose'
import { ROLE_HOME, type JwtClaims, type Role } from '@artisaans/shared'
import { env } from './env'

const secret = new TextEncoder().encode(env.AUTH_JWT_SECRET)

/**
 * Reads and verifies the session cookie. Memoised for the render pass.
 * Returns null when there is no valid session (expired / missing / tampered).
 * Token refresh is handled upstream in proxy.ts.
 */
export const getSession = cache(async (): Promise<JwtClaims | null> => {
  const token = (await cookies()).get(env.SESSION_COOKIE)?.value
  if (!token) return null
  try {
    const { payload } = await jwtVerify(token, secret)
    return payload as unknown as JwtClaims
  } catch {
    return null
  }
})

/** Use in protected server components / actions. Redirects to /login if unauthenticated. */
export async function verifySession(): Promise<JwtClaims> {
  const session = await getSession()
  if (!session) redirect('/login')
  return session
}

/** Redirects to the caller's own home when their role is not allowed here. */
export async function requireRole(...roles: Role[]): Promise<JwtClaims> {
  const session = await verifySession()
  if (!roles.includes(session.role)) redirect(ROLE_HOME[session.role])
  return session
}
