'use server'

import { redirect } from 'next/navigation'
import { ROLE_HOME, type Envelope, type LoginResponse } from '@artisaans/shared'
import { env } from '@/lib/env'
import { clearSession, readTokens, setSession } from '@/lib/session'

export interface LoginState {
  error?: string
}

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get('email') ?? '').trim()
  const password = String(formData.get('password') ?? '')

  if (!email || !password) {
    return { error: 'Enter your email and password.' }
  }

  const res = await fetch(`${env.API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ email, password }),
    cache: 'no-store',
  })

  if (!res.ok) {
    return { error: 'Invalid email or password.' }
  }

  const { data } = (await res.json()) as Envelope<LoginResponse>
  await setSession(data)
  redirect(ROLE_HOME[data.user.role])
}

export async function logout() {
  const { accessToken } = await readTokens()
  await fetch(`${env.API_URL}/auth/logout`, {
    method: 'POST',
    headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : {},
    cache: 'no-store',
  }).catch(() => {})
  await clearSession()
  redirect('/login')
}
