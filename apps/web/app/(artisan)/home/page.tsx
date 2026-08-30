import { Compass, FileText, House, MapPin, UserRound } from 'lucide-react'
import type { ArtisanDto } from '@artisaans/shared'
import { requireRole } from '@/lib/dal'
import { apiGet } from '@/lib/api'
import { AppShell, type NavItem } from '@/components/app-shell'

const NAV: NavItem[] = [
  { label: 'Home', href: '/home', icon: House },
  { label: 'Opportunities', href: '#', icon: Compass },
  { label: 'Applications', href: '#', icon: FileText },
  { label: 'Profile', href: '#', icon: UserRound },
]

const OPPORTUNITIES = [
  { title: 'Senior Frontend Engineer', company: 'Northstar Labs', location: 'Remote (EU)', match: '94% match' },
  { title: 'Design Systems Lead', company: 'Cloudform', location: 'Remote', match: '89% match' },
  { title: 'Full-Stack Engineer', company: 'Atlas', location: 'Hybrid · Tirana', match: '81% match' },
]

export default async function ArtisanHomePage() {
  const session = await requireRole('artisan')
  const mine = await apiGet<ArtisanDto[]>('/artisans/me')
  const profile = mine[0]

  return (
    <AppShell
      role={session.role}
      user={{ name: session.name, email: session.email }}
      nav={NAV}
      title={`Welcome back, ${session.name.split(' ')[0]}`}
    >
      {profile && (
        <section className="rounded-2xl border border-zinc-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Your profile</h2>
            <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-600">
              {profile.available ? 'Open to work' : 'Not looking'}
            </span>
          </div>
          <p className="mt-3 text-lg font-semibold">{profile.name}</p>
          <p className="text-sm text-zinc-500">{profile.title}</p>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-zinc-400">
            <MapPin className="size-4" /> {profile.location}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {profile.skills.map((s) => (
              <span key={s} className="rounded-full border border-zinc-200 px-3 py-1 text-sm text-zinc-600">
                {s}
              </span>
            ))}
          </div>
          <a
            href={`/resume/${profile.slug}`}
            className="mt-4 inline-block text-sm font-medium text-violet-600 hover:underline"
          >
            View public resume →
          </a>
        </section>
      )}

      <section className="rounded-2xl border border-zinc-200 bg-white p-5">
        <h2 className="font-semibold">Opportunities for you</h2>
        <ul className="mt-4 divide-y divide-zinc-100">
          {OPPORTUNITIES.map((o) => (
            <li key={o.title} className="flex items-center gap-3 py-3">
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{o.title}</p>
                <p className="truncate text-xs text-zinc-400">
                  {o.company} · {o.location}
                </p>
              </div>
              <span className="rounded-md bg-violet-50 px-2 py-0.5 text-xs font-medium text-violet-600">{o.match}</span>
            </li>
          ))}
        </ul>
      </section>
    </AppShell>
  )
}
