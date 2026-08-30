'use client'

import { useState, type ReactNode } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Anvil,
  Bell,
  ChevronDown,
  ChevronsLeft,
  Command,
  HelpCircle,
  LogOut,
  Plus,
  Rocket,
  Search,
  Settings,
  Users,
  type LucideIcon,
} from 'lucide-react'
import type { Role } from '@artisaans/shared'
import { logout } from '@/app/actions/auth'

export interface NavItem {
  label: string
  href: string
  icon: LucideIcon
}

export interface CollectionItem extends NavItem {
  tint: string
}

const SECONDARY: NavItem[] = [
  { label: 'Team Access', href: '#', icon: Users },
  { label: 'Help Center', href: '#', icon: HelpCircle },
  { label: 'Notification', href: '#', icon: Bell },
  { label: 'Account Setting', href: '#', icon: Settings },
]

const ROLE_LABEL: Record<Role, string> = {
  admin: 'Admin console',
  business: 'Riyadh, Saudi Arabia',
  artisan: 'Artisan workspace',
}

function initials(name: string) {
  return name
    .split(' ')
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase()
}

export function AppShell({
  role,
  user,
  nav,
  collections,
  showPlan = false,
  title,
  actions,
  children,
}: {
  role: Role
  user: { name: string; email: string }
  nav: NavItem[]
  collections?: CollectionItem[]
  showPlan?: boolean
  title: string
  actions?: ReactNode
  children: ReactNode
}) {
  const [collapsed, setCollapsed] = useState(false)
  const pathname = usePathname()

  const isActive = (href: string) => href !== '#' && (pathname === href || pathname.startsWith(href + '/'))

  return (
    <div className="flex min-h-screen bg-zinc-100 text-zinc-900">
      <aside
        className={
          'sticky top-0 flex h-screen shrink-0 flex-col border-r border-zinc-200 bg-white transition-all ' +
          (collapsed ? 'w-[76px]' : 'w-[264px]')
        }
      >
        <div className="flex items-center gap-3 px-4 py-4">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-zinc-900 text-white">
            <Anvil className="size-4" />
          </div>
          {!collapsed && (
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">artisaans</p>
              <p className="truncate text-xs text-zinc-400">{ROLE_LABEL[role]}</p>
            </div>
          )}
          <button
            onClick={() => setCollapsed((c) => !c)}
            className="rounded-md p-1 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600"
            aria-label="Toggle sidebar"
          >
            <ChevronsLeft className={'size-4 transition-transform ' + (collapsed ? 'rotate-180' : '')} />
          </button>
        </div>

        {!collapsed && (
          <div className="px-3 pb-2">
            <div className="flex items-center gap-2 rounded-lg border border-zinc-200 bg-zinc-50 px-2.5 py-2 text-sm text-zinc-400">
              <Search className="size-4" />
              <span className="flex-1">Search</span>
              <kbd className="flex items-center gap-0.5 rounded border border-zinc-200 bg-white px-1 text-[10px] text-zinc-400">
                <Command className="size-2.5" />
              </kbd>
            </div>
          </div>
        )}

        <nav className="mt-1 space-y-0.5 px-3">
          {nav.map(({ label, href, icon: Icon }) => (
            <Link
              key={label}
              href={href}
              className={
                'flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-sm transition-colors ' +
                (isActive(href) ? 'bg-zinc-900 font-medium text-white' : 'text-zinc-600 hover:bg-zinc-100') +
                (collapsed ? ' justify-center' : '')
              }
            >
              <Icon className="size-4 shrink-0" />
              {!collapsed && <span>{label}</span>}
            </Link>
          ))}
        </nav>

        {!collapsed && collections && collections.length > 0 && (
          <div className="mt-6 px-3">
            <div className="flex items-center justify-between px-2.5">
              <span className="flex items-center gap-1 text-[11px] font-medium uppercase tracking-wider text-zinc-400">
                Collections <ChevronDown className="size-3" />
              </span>
              <button className="rounded p-0.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-600">
                <Plus className="size-3.5" />
              </button>
            </div>
            <div className="mt-1 space-y-0.5">
              {collections.map(({ label, href, icon: Icon, tint }) => (
                <Link
                  key={label}
                  href={href}
                  className="flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-sm text-zinc-600 hover:bg-zinc-100"
                >
                  <Icon className={'size-4 shrink-0 ' + tint} />
                  <span>{label}</span>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="mt-auto space-y-4 px-3 pb-3">
          {!collapsed && showPlan && (
            <div className="rounded-xl border border-zinc-200 p-3">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium">Starter Plan</span>
                <span className="text-xs text-zinc-400">3 days remaining</span>
              </div>
              <div className="mt-2 h-1 overflow-hidden rounded-full bg-zinc-100">
                <div className="h-full w-[22%] rounded-full bg-rose-500" />
              </div>
              <button className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-zinc-200 py-2 text-sm font-medium hover:bg-zinc-50">
                <Rocket className="size-3.5" /> Upgrade the plan
              </button>
            </div>
          )}

          <nav className="space-y-0.5">
            {SECONDARY.map(({ label, icon: Icon }) => (
              <button
                key={label}
                className={
                  'flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-sm text-zinc-600 hover:bg-zinc-100 ' +
                  (collapsed ? 'justify-center' : '')
                }
              >
                <Icon className="size-4 shrink-0" />
                {!collapsed && <span>{label}</span>}
              </button>
            ))}
            <form action={logout}>
              <button
                type="submit"
                className={
                  'flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-sm text-zinc-600 hover:bg-zinc-100 ' +
                  (collapsed ? 'justify-center' : '')
                }
              >
                <LogOut className="size-4 shrink-0" />
                {!collapsed && <span>Sign out</span>}
              </button>
            </form>
          </nav>

          <div className="flex items-center gap-3 border-t border-zinc-200 pt-3">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-xs font-semibold text-white">
              {initials(user.name)}
            </div>
            {!collapsed && (
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{user.name}</p>
                <p className="truncate text-xs text-zinc-400">{user.email}</p>
              </div>
            )}
          </div>
        </div>
      </aside>

      <main className="min-w-0 flex-1">
        <header className="flex flex-wrap items-center justify-between gap-3 px-6 py-5">
          <h1 className="text-lg font-semibold">{title}</h1>
          {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
        </header>
        <div className="space-y-6 px-6 pb-10">{children}</div>
      </main>
    </div>
  )
}
