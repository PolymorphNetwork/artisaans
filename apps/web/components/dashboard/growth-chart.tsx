'use client'

import { useMemo, useRef, useState } from 'react'
import { UserRound } from 'lucide-react'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export function GrowthChart({ series }: { series: number[] }) {
  const W = 820
  const H = 260
  const PAD_B = 28
  const max = 40000
  const min = (series.length ? Math.min(...series) : 0) * 0.9

  const pts = useMemo(
    () =>
      series.map((v, i) => ({
        x: (i / Math.max(1, series.length - 1)) * W,
        y: H - PAD_B - ((v - min) / (max - min)) * (H - PAD_B - 8),
        v,
      })),
    [series, min],
  )

  const line = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ')
  const area = `${line} L${W} ${H - PAD_B} L0 ${H - PAD_B} Z`

  const initial = Math.min(30, series.length - 1)
  const [hover, setHover] = useState<number>(initial)
  const wrapRef = useRef<HTMLDivElement>(null)

  function onMove(e: React.MouseEvent) {
    const el = wrapRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const ratio = (e.clientX - rect.left) / rect.width
    setHover(Math.max(0, Math.min(series.length - 1, Math.round(ratio * (series.length - 1)))))
  }

  const active = pts[hover]
  if (!active) return null

  return (
    <div ref={wrapRef} className="relative mt-6 select-none" onMouseMove={onMove} onMouseLeave={() => setHover(initial)}>
      <div className="pointer-events-none absolute inset-y-0 left-0 flex w-8 flex-col justify-between pb-7 text-[10px] text-zinc-400">
        {['40k', '30k', '20k', '10k', '0k'].map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="h-[260px] w-full overflow-visible pl-8" preserveAspectRatio="none">
        <defs>
          <linearGradient id="growthFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgb(124 58 237)" stopOpacity="0.18" />
            <stop offset="100%" stopColor="rgb(124 58 237)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {[0.25, 0.5, 0.75, 1].map((f) => (
          <line
            key={f}
            x1="0"
            x2={W}
            y1={(H - PAD_B) * f}
            y2={(H - PAD_B) * f}
            stroke="rgb(228 228 231)"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
        ))}

        <path d={area} fill="url(#growthFill)" />
        <path
          d={line}
          fill="none"
          stroke="rgb(124 58 237)"
          strokeWidth="2"
          strokeLinejoin="round"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />

        <rect x={active.x - 9} y={0} width={18} height={H - PAD_B} fill="rgb(124 58 237)" opacity="0.08" rx="4" />
        <line x1={active.x} x2={active.x} y1={0} y2={H - PAD_B} stroke="rgb(124 58 237)" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx={active.x} cy={active.y} r="5" fill="white" stroke="rgb(124 58 237)" strokeWidth="2" />
      </svg>

      <div className="ml-8 flex justify-between px-1 text-[10px] text-zinc-400">
        {MONTHS.map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>

      <div
        className="pointer-events-none absolute -translate-x-1/2 -translate-y-full rounded-xl border border-zinc-200 bg-white px-3 py-2 text-center shadow-lg"
        style={{ left: `calc(2rem + ${(active.x / W).toFixed(4)} * (100% - 2rem))`, top: Math.max(4, active.y - 6) }}
      >
        <p className="flex items-center gap-1.5 text-sm font-semibold text-zinc-900">
          <UserRound className="size-3.5 text-zinc-400" />
          {active.v.toLocaleString()}
        </p>
        <p className="mt-0.5 text-[11px] text-zinc-400">
          {MONTHS[Math.floor((hover / series.length) * 12)]}, 2026
        </p>
      </div>
    </div>
  )
}
