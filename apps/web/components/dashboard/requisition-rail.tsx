'use client'

import { useRef } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Film,
  FolderKanban,
  Palette,
  Radar,
  UserRound,
  UserSearch,
  Users,
  type LucideIcon,
} from 'lucide-react'
import type { RequisitionDto } from '@artisaans/shared'

const ICONS: Record<string, LucideIcon> = {
  folder: FolderKanban,
  fullstack: UserSearch,
  palette: Palette,
  film: Film,
  radar: Radar,
}

const TINTS: Record<string, string> = {
  violet: 'bg-violet-50 text-violet-600',
  sky: 'bg-sky-50 text-sky-600',
  rose: 'bg-rose-50 text-rose-600',
  emerald: 'bg-emerald-50 text-emerald-600',
  amber: 'bg-amber-50 text-amber-600',
}

function StatusPill({ status }: { status: RequisitionDto['status'] }) {
  return (
    <span
      className={
        'rounded-md px-2 py-0.5 text-xs font-medium capitalize ' +
        (status === 'active' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600')
      }
    >
      {status === 'active' ? 'Active' : 'Pause'}
    </span>
  )
}

export function RequisitionRail({ items }: { items: RequisitionDto[] }) {
  const railRef = useRef<HTMLDivElement>(null)
  const scroll = (dir: 1 | -1) => railRef.current?.scrollBy({ left: dir * 360, behavior: 'smooth' })

  return (
    <div className="relative">
      <div ref={railRef} className="flex gap-4 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {items.map((r) => {
          const Icon = ICONS[r.iconKey] ?? FolderKanban
          return (
            <article key={r.id} className="w-[340px] shrink-0 rounded-2xl border border-zinc-200 bg-white p-5">
              <div className={'flex size-9 items-center justify-center rounded-lg ' + (TINTS[r.tintKey] ?? TINTS.violet)}>
                <Icon className="size-4" />
              </div>
              <h3 className="mt-3 font-semibold">{r.title}</h3>
              <p className="mt-1 line-clamp-1 text-sm text-zinc-400">{r.description}</p>
              <dl className="mt-4 space-y-2.5 border-t border-zinc-100 pt-4 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="flex items-center gap-2 text-zinc-500">
                    <Clock className="size-4" /> Status
                  </dt>
                  <dd>
                    <StatusPill status={r.status} />
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="flex items-center gap-2 text-zinc-500">
                    <Users className="size-4" /> Candidates
                  </dt>
                  <dd className="font-medium">{r.shortlisted} Shortlisted</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="flex items-center gap-2 text-zinc-500">
                    <UserRound className="size-4" /> Created by
                  </dt>
                  <dd className="font-medium">{r.ownerName}</dd>
                </div>
              </dl>
            </article>
          )
        })}
      </div>
      <button
        onClick={() => scroll(-1)}
        className="absolute -left-3 top-1/2 hidden size-8 -translate-y-1/2 items-center justify-center rounded-full border border-zinc-200 bg-white shadow-sm hover:bg-zinc-50 lg:flex"
        aria-label="Scroll left"
      >
        <ChevronLeft className="size-4" />
      </button>
      <button
        onClick={() => scroll(1)}
        className="absolute -right-3 top-1/2 hidden size-8 -translate-y-1/2 items-center justify-center rounded-full border border-zinc-200 bg-white shadow-sm hover:bg-zinc-50 lg:flex"
        aria-label="Scroll right"
      >
        <ChevronRight className="size-4" />
      </button>
    </div>
  )
}
