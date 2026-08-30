import {
  Clock,
  FolderKanban,
  LayoutDashboard,
  Library,
  MessageSquareText,
  Search,
  Send,
  UserRound,
  UserSearch,
  Film,
  Palette,
  ChevronDown,
  ChevronRight,
} from 'lucide-react'
import type { CandidateDto, DashboardStatsDto, RequisitionDto } from '@artisaans/shared'
import { requireRole } from '@/lib/dal'
import { apiGet } from '@/lib/api'
import { AppShell, type CollectionItem, type NavItem } from '@/components/app-shell'
import { RequisitionRail } from '@/components/dashboard/requisition-rail'
import { GrowthChart } from '@/components/dashboard/growth-chart'

const NAV: NavItem[] = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Talent Search', href: '#', icon: UserSearch },
  { label: 'Library', href: '#', icon: Library },
  { label: 'Engagement', href: '#', icon: Send },
  { label: 'Interviews', href: '#', icon: Clock },
]

const COLLECTIONS: CollectionItem[] = [
  { label: 'Backend Engineers', href: '#', icon: FolderKanban, tint: 'text-violet-600' },
  { label: 'Product Designer', href: '#', icon: Palette, tint: 'text-rose-500' },
  { label: 'Motion Designer', href: '#', icon: Film, tint: 'text-emerald-500' },
]

const STAT_META: { key: keyof DashboardStatsDto; label: string; hint: string; icon: typeof FolderKanban; tint: string }[] = [
  { key: 'activeTalentPools', label: 'Active Talent Pools', hint: 'Total pools created', icon: FolderKanban, tint: 'text-rose-500' },
  { key: 'candidatesTracked', label: 'Candidates Tracked', hint: 'Profiles currently saved', icon: UserRound, tint: 'text-violet-600' },
  { key: 'searchQueriesRun', label: 'Search Queries Run', hint: 'Total discovery sessions', icon: Search, tint: 'text-emerald-500' },
  { key: 'outreachInitiated', label: 'Outreach Initiated', hint: 'Messages sent to candidates', icon: MessageSquareText, tint: 'text-sky-500' },
]

const CANDIDATE_TINTS: Record<string, string> = {
  violet: 'bg-violet-100 text-violet-700',
  sky: 'bg-sky-100 text-sky-700',
  emerald: 'bg-emerald-100 text-emerald-700',
  amber: 'bg-amber-100 text-amber-700',
  rose: 'bg-rose-100 text-rose-700',
  indigo: 'bg-indigo-100 text-indigo-700',
}

function initials(name: string) {
  return name.split(' ').slice(0, 2).map((p) => p[0]).join('').toUpperCase()
}

const HeaderActions = (
  <>
    <span className="flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-sm font-medium">
      <span className="size-3.5 rounded-full bg-amber-400" /> 3,212
    </span>
    <span className="flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-sm text-zinc-600">
      <span className="size-2 rounded-full bg-violet-500" /> All systems operational
    </span>
    <button className="flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-sm text-zinc-600 hover:bg-zinc-50">
      <MessageSquareText className="size-4" /> Share Feedback
    </button>
    <button className="flex items-center gap-1.5 rounded-lg bg-violet-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-violet-700">
      <UserSearch className="size-4" /> Start a Search
    </button>
  </>
)

export default async function DashboardPage() {
  const session = await requireRole('business', 'admin')

  const [requisitions, candidates, stats] = await Promise.all([
    apiGet<RequisitionDto[]>('/requisitions'),
    apiGet<CandidateDto[]>('/candidates'),
    apiGet<DashboardStatsDto>('/dashboard/stats'),
  ])

  const recent = candidates.slice(0, 6)

  return (
    <AppShell
      role={session.role}
      user={{ name: session.name, email: session.email }}
      nav={NAV}
      collections={COLLECTIONS}
      showPlan
      title="Dashboard"
      actions={HeaderActions}
    >
      <RequisitionRail items={requisitions} />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {STAT_META.map(({ key, label, hint, icon: Icon, tint }) => (
          <div key={key} className="rounded-2xl border border-zinc-200 bg-white p-5">
            <div className="flex items-center justify-between">
              <span className="text-sm text-zinc-500">{label}</span>
              <Icon className={'size-4 ' + tint} />
            </div>
            <p className="mt-3 text-4xl font-semibold tracking-tight">{stats[key] as number}</p>
            <p className="mt-2 text-sm text-zinc-400">{hint}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <section className="rounded-2xl border border-zinc-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Candidate Growth</h2>
            <button className="flex items-center gap-1.5 rounded-lg border border-zinc-200 px-2.5 py-1.5 text-sm text-zinc-600 hover:bg-zinc-50">
              Monthly <ChevronDown className="size-3.5" />
            </button>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <UserRound className="size-5 text-zinc-400" />
            <span className="text-3xl font-semibold tracking-tight">
              {stats.candidateGrowthTotal.toLocaleString()}
            </span>
          </div>
          <p className="mt-1 text-sm text-zinc-400">
            Profiles added this month{' '}
            <span className="ml-1 text-emerald-500">↑ {stats.candidateGrowthChangePct}%</span>
          </p>
          <GrowthChart series={stats.candidateGrowthSeries} />
        </section>

        <section className="rounded-2xl border border-zinc-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Recent Candidates</h2>
            <button className="flex items-center gap-1.5 rounded-lg border border-zinc-200 px-2.5 py-1.5 text-sm text-zinc-600 hover:bg-zinc-50">
              This Month <ChevronDown className="size-3.5" />
            </button>
          </div>
          <ul className="mt-4 divide-y divide-zinc-100">
            {recent.map((c) => (
              <li key={c.id} className="flex items-center gap-3 py-3">
                <div
                  className={
                    'flex size-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold ' +
                    (CANDIDATE_TINTS[c.tintKey] ?? CANDIDATE_TINTS.violet)
                  }
                >
                  {initials(c.name)}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">{c.name}</p>
                </div>
                <span className="hidden text-sm text-zinc-400 sm:block">{c.title}</span>
                <ChevronRight className="size-4 text-zinc-300" />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </AppShell>
  )
}
