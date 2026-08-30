import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Anvil, ArrowLeft, ArrowUpRight, Check, MapPin, ShieldCheck } from 'lucide-react'
import type { ArtisanDto } from '@artisaans/shared'
import { apiGetPublic } from '@/lib/api'

type Params = { slug: string }

async function getArtisan(slug: string): Promise<ArtisanDto | null> {
  return apiGetPublic<ArtisanDto>(`/artisans/${encodeURIComponent(slug)}`)
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const artisan = await getArtisan(slug)
  if (!artisan) return { title: 'Profile not found — artisaans' }
  return {
    title: `${artisan.name} — ${artisan.title} · artisaans`,
    description: artisan.bio,
  }
}

export default async function ResumePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params
  const artisan = await getArtisan(slug)
  if (!artisan) notFound()

  return (
    <main className="min-h-screen bg-background text-foreground">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 sm:px-8 lg:px-12">
        <Link href="/" className="group flex items-center gap-2" aria-label="Back to artisaans home">
          <span className="brand-mark">
            <Anvil className="size-4" />
          </span>
          <span className="font-mono text-sm font-semibold tracking-[-0.04em]">artisaans</span>
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" /> Back to artisaans
        </Link>
      </nav>

      <section className="mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8 lg:px-12 lg:pb-28 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[.7fr_1.3fr] lg:items-start lg:gap-20">
          <div className="relative overflow-hidden rounded-[2rem] border border-border bg-secondary/50">
            <Image
              src={artisan.photoUrl}
              alt={`Portrait of ${artisan.name}`}
              width={800}
              height={1000}
              className="aspect-[4/5] w-full object-cover"
              priority
            />
            {artisan.available && (
              <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-card/95 px-3 py-2 font-mono text-[10px] uppercase tracking-[.14em] text-muted-foreground shadow-sm">
                <span className="size-1.5 rounded-full bg-accent" /> Available for select projects
              </div>
            )}
          </div>

          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3">
              <p className="eyebrow">
                Verified {artisan.discipline.toLowerCase()} / {artisan.badgeId}
              </p>
              <span className="inline-flex items-center gap-1 rounded-full bg-accent/15 px-2.5 py-1 text-xs font-medium text-accent-foreground">
                <ShieldCheck className="size-3.5 text-accent" /> artisaans network
              </span>
            </div>
            <h1 className="mt-6 text-balance text-5xl font-semibold tracking-[-.07em] sm:text-7xl">{artisan.name}</h1>
            <p className="mt-4 text-xl text-muted-foreground sm:text-2xl">{artisan.title}</p>
            <div className="mt-5 flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="size-4 text-accent" /> {artisan.location}
            </div>
            <p className="mt-10 max-w-2xl text-lg leading-8 text-muted-foreground">{artisan.bio}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a
                href={`mailto:hello@artisaans.com?subject=${encodeURIComponent(artisan.name + ' introduction')}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
              >
                Request an introduction <ArrowUpRight className="size-4" />
              </a>
              <a
                href="#experience"
                className="inline-flex items-center justify-center rounded-full border border-border bg-card px-6 py-3.5 text-sm font-medium transition-colors hover:bg-muted"
              >
                View experience
              </a>
            </div>
          </div>
        </div>

        <div
          className="mt-20 grid gap-12 border-t border-border pt-12 lg:grid-cols-[.7fr_1.3fr] lg:gap-20"
          id="experience"
        >
          <div>
            <p className="eyebrow">Core strengths</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-.05em]">The tools behind the work.</h2>
            <div className="mt-7 flex flex-wrap gap-2">
              {artisan.skills.map((skill) => (
                <span key={skill} className="rounded-full border border-border bg-card px-3.5 py-2 text-sm">
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="eyebrow">Selected experience</p>
            <div className="mt-5 divide-y divide-border border-y border-border">
              {artisan.experience.map((item) => (
                <article key={item.title} className="grid gap-3 py-7 sm:grid-cols-[150px_1fr]">
                  <p className="font-mono text-xs text-muted-foreground">{item.period}</p>
                  <div>
                    <h3 className="text-lg font-medium tracking-[-.03em]">{item.title}</h3>
                    <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">{item.body}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-secondary/35">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-12 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
          <div>
            <p className="eyebrow">A thoughtful match starts here</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-.05em]">Want {artisan.name.split(' ')[0]} on your team?</h2>
          </div>
          <a
            href={`mailto:hello@artisaans.com?subject=${encodeURIComponent('Meet ' + artisan.name)}`}
            className="inline-flex items-center gap-2 self-start rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground"
          >
            Talk to artisaans <ArrowUpRight className="size-4" />
          </a>
        </div>
      </section>

      <footer className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <span className="font-mono">© 2025 artisaans</span>
        <span className="inline-flex items-center gap-2">
          <Check className="size-3.5 text-accent" /> Profile reviewed by artisaans
        </span>
      </footer>
    </main>
  )
}
