'use client'

import { useActionState } from 'react'
import { Anvil, ArrowRight } from 'lucide-react'
import { login, type LoginState } from '@/app/actions/auth'

const initial: LoginState = {}

const DEMO = [
  { role: 'Admin', email: 'admin@artisaans.com' },
  { role: 'Business', email: 'business@artisaans.com' },
  { role: 'Engineer', email: 'engineer@artisaans.com' },
]

export default function LoginPage() {
  const [state, formAction, pending] = useActionState(login, initial)

  return (
    <main className="grid min-h-screen place-items-center bg-zinc-100 px-4 text-zinc-900">
      <div className="w-full max-w-sm">
        <div className="mb-6 flex items-center gap-2">
          <span className="flex size-8 items-center justify-center rounded-[9px] bg-zinc-900 text-white">
            <Anvil className="size-4" />
          </span>
          <span className="font-mono text-sm font-semibold tracking-[-0.04em]">artisaans</span>
        </div>

        <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
          <h1 className="text-lg font-semibold">Sign in</h1>
          <p className="mt-1 text-sm text-zinc-500">Access your workspace.</p>

          <form action={formAction} className="mt-5 space-y-3">
            <label className="block text-sm">
              <span className="text-zinc-600">Email</span>
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400"
              />
            </label>
            <label className="block text-sm">
              <span className="text-zinc-600">Password</span>
              <input
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="mt-1 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400"
              />
            </label>

            {state.error && <p className="text-sm text-rose-600">{state.error}</p>}

            <button
              type="submit"
              disabled={pending}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-zinc-900 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-800 disabled:opacity-60"
            >
              {pending ? 'Signing in…' : 'Sign in'} <ArrowRight className="size-4" />
            </button>
          </form>
        </div>

        <div className="mt-4 rounded-xl border border-zinc-200 bg-white/60 p-3 text-xs text-zinc-500">
          <p className="font-medium text-zinc-600">Demo accounts — password “password”</p>
          <ul className="mt-1 space-y-0.5">
            {DEMO.map((d) => (
              <li key={d.email}>
                <span className="inline-block w-16 text-zinc-400">{d.role}</span>
                {d.email}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  )
}
