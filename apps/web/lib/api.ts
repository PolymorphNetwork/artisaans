import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import type { Envelope } from '@artisaans/shared'
import { env } from './env'

/**
 * Server-only authenticated GET against the NestJS API. The access token is
 * refreshed upstream by proxy.ts, so here a 401 means the session is truly gone.
 */
export async function apiGet<T>(path: string): Promise<T> {
  const token = (await cookies()).get(env.SESSION_COOKIE)?.value
  const res = await fetch(`${env.API_URL}${path}`, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    cache: 'no-store',
  })

  if (res.status === 401) redirect('/login')
  if (!res.ok) {
    throw new Error(`API ${path} responded ${res.status}`)
  }

  const json = (await res.json()) as Envelope<T>
  return json.data
}

/** Unauthenticated GET for the public marketing surface. Returns null on 404. */
export async function apiGetPublic<T>(path: string): Promise<T | null> {
  let res: Response
  try {
    res = await fetch(`${env.API_URL}${path}`, { next: { revalidate: 60 } })
  } catch {
    return null
  }
  if (res.status === 404) return null
  if (!res.ok) throw new Error(`API ${path} responded ${res.status}`)
  const json = (await res.json()) as Envelope<T>
  return json.data
}
