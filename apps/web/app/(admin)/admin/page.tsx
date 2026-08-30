import { Building2, FolderKanban, LayoutDashboard, ShieldCheck, UserCog, Users } from 'lucide-react'
import type { ArtisanDto, RequisitionDto } from '@artisaans/shared'
import { requireRole } from '@/lib/dal'
import { apiGet } from '@/lib/api'
import { AppShell, type NavItem } from '@/components/app-shell'

const NAV: NavItem[] = [
  { label: 'Overview', href: '/admin', icon: LayoutDashboard },
  { label: 'Artisans', href: '#', icon: Users },
  { label: 'Businesses', href: '#', icon: Building2 },
  { label: 'Requisitions', href: '#', icon: FolderKanban },
  { label: 'Team', href: '#', icon: UserCog },
]

export default async function AdminPage() {
  const session = await requireRole('admin')
  const [artisans, requisitions] = await Promise.all([
    apiGet<ArtisanDto[]>('/artisans'),
    apiGet<RequisitionDto[]>('/requisitions'),
  ])

  const stats = [
    { label: 'Verified artisans', value: artisans.length, hint: 'In the talent network' },
    { label: 'Open requisitions', value: requisitions.filter((r) => r.status === 'active').length, hint: 'Across all businesses' },
    { label: 'Total shortlisted', value: requisitions.reduce((n, r) => n + r.shortlisted, 0), hint: 'Candidates in pipelines' },
  ]

  return (
    <AppShell
      role={session.role}
      user={{ name: session.name, email: session.email }}
      nav={NAV}
      title="Overview"
    >
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-zinc-200 bg-white p-5">
            <span className="text-sm text-zinc-500">{s.label}</span>
            <p className="mt-3 text-4xl font-semibold tracking-tight">{s.value}</p>
            <p className="mt-2 text-sm text-zinc-400">{s.hint}</p>
          </div>
        ))}
      </div>

      <section className="rounded-2xl border border-zinc-200 bg-white p-5">
        <h2 className="font-semibold">Artisans pending review</h2>
        <ul className="mt-4 divide-y divide-zinc-100">
          {artisans.map((a) => (
            <li key={a.id} className="flex items-center gap-3 py-3">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-zinc-900 text-xs font-semibold text-white">
                {a.name.split(' ').slice(0, 2).map((p) => p[0]).join('')}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{a.name}</p>
                <p className="truncate text-xs text-zinc-400">{a.title} · {a.location}</p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-600">
                <ShieldCheck className="size-3.5" /> {a.badgeId}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </AppShell>
  )
}
