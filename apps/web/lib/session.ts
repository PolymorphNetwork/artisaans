import { cookies } from 'next/headers'
import type { AuthTokens } from '@artisaans/shared'
import { ACCESS_MAX_AGE, REFRESH_MAX_AGE, env } from './env'

const baseCookie = {
  httpOnly: true,
  sameSite: 'lax' as const,
  secure: process.env.NODE_ENV === 'production',
  path: '/',
}

export async function setSession(tokens: AuthTokens) {
  const jar = await cookies()
  jar.set(env.SESSION_COOKIE, tokens.accessToken, { ...baseCookie, maxAge: ACCESS_MAX_AGE })
  jar.set(env.REFRESH_COOKIE, tokens.refreshToken, { ...baseCookie, maxAge: REFRESH_MAX_AGE })
}

export async function clearSession() {
  const jar = await cookies()
  jar.delete(env.SESSION_COOKIE)
  jar.delete(env.REFRESH_COOKIE)
}

export async function readTokens() {
  const jar = await cookies()
  return {
    accessToken: jar.get(env.SESSION_COOKIE)?.value,
    refreshToken: jar.get(env.REFRESH_COOKIE)?.value,
  }
}
