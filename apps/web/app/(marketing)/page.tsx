import { Anvil, ArrowUpRight, Check, ChevronRight, Globe2, Menu, Sparkles, Star, Users } from 'lucide-react'

const cities = ['Tirana', 'Pristina', 'Skopje', 'Sarajevo', 'Podgorica']

export default function Page() {
  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6 sm:px-8 lg:px-12">
        <a href="#top" className="group flex items-center gap-2" aria-label="artisaans home">
          <span className="brand-mark"><Anvil className="size-4" /></span>
          <span className="font-mono text-sm font-semibold tracking-[-0.04em]">artisaans</span>
        </a>
        <div className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          <a href="#how-it-works" className="transition-colors hover:text-foreground">How it works</a>
          <a href="#for-engineers" className="transition-colors hover:text-foreground">For artisans</a>
          <a href="#for-businesses" className="transition-colors hover:text-foreground">For businesses</a>
        </div>
        <a href="/login" className="hidden items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5 sm:flex">
          Sign in <ArrowUpRight className="size-4" />
        </a>
        <button className="rounded-full border border-border p-2 md:hidden" aria-label="Open navigation">
          <Menu className="size-5" />
        </button>
      </nav>

      <section id="top" className="relative mx-auto grid max-w-7xl gap-14 px-5 pb-20 pt-16 sm:px-8 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:gap-10 lg:px-12 lg:pb-28 lg:pt-24">
        <div className="relative z-10 max-w-3xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 font-mono text-xs text-muted-foreground shadow-sm">
            <span className="size-1.5 rounded-full bg-accent" />
            Now welcoming Albania&apos;s best
          </div>
          <h1 className="max-w-3xl text-balance text-5xl font-semibold leading-[.98] tracking-[-0.07em] sm:text-7xl lg:text-[clamp(4rem,7vw,7.5rem)]">
            Balkan talent.<br /><span className="text-primary">World-class work.</span>
          </h1>
          <p className="mt-8 max-w-xl text-pretty text-lg leading-8 text-muted-foreground sm:text-xl">
            Get access to the <strong className="font-medium text-foreground">top 1% of engineers</strong> across the Balkans. Build your next chapter with companies that value exceptional craft.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href="#for-businesses" className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5">
              Hire exceptional talent <ArrowUpRight className="size-4" />
            </a>
            <a href="#for-engineers" className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-6 py-3.5 text-sm font-medium transition-colors hover:bg-muted">
              Join as an engineer <ChevronRight className="size-4" />
            </a>
          </div>
          <div className="mt-12 flex items-center gap-3 text-sm text-muted-foreground">
            <div className="flex -space-x-2">
              {['AL', 'KS', 'MK', 'ME'].map((item) => <span key={item} className="flex size-8 items-center justify-center rounded-full border-2 border-background bg-secondary font-mono text-[10px] font-semibold text-secondary-foreground">{item}</span>)}
            </div>
            <span>Built from the region, trusted worldwide.</span>
          </div>
        </div>

        <div className="relative min-h-[390px] lg:min-h-[520px]">
          <div className="map-grid absolute inset-0 rounded-[2rem] border border-border bg-card" />
          <div className="relative flex h-full min-h-[390px] items-center justify-center overflow-hidden rounded-[2rem] border border-border bg-card p-6 lg:min-h-[520px]">
            <div className="absolute left-7 top-7 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[.16em] text-muted-foreground"><Globe2 className="size-3.5" /> The Balkans / 41.3275° N</div>
            <div className="balkan-orbit absolute size-[280px] rounded-full border border-accent/30 sm:size-[360px] lg:size-[430px]" />
            <div className="balkan-orbit balkan-orbit-delay absolute size-[190px] rounded-full border border-accent/20 sm:size-[260px] lg:size-[320px]" />
            <div className="relative z-10 flex size-32 flex-col items-center justify-center rounded-full bg-primary text-center text-primary-foreground shadow-2xl sm:size-40">
              <span className="font-mono text-3xl font-semibold tracking-[-.08em]">1%</span>
              <span className="mt-1 text-[10px] uppercase tracking-[.14em] text-primary-foreground/70">by invitation</span>
            </div>
            <div className="absolute bottom-7 left-7 right-7 flex items-end justify-between border-t border-border pt-4">
              <div><p className="font-mono text-[10px] uppercase tracking-[.15em] text-muted-foreground">Starting in</p><p className="mt-1 text-sm font-medium">Albania, 2025</p></div>
              <Sparkles className="size-5 text-accent" />
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-card/60">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-5 py-6 sm:px-8 lg:px-12">
          <p className="font-mono text-[10px] uppercase tracking-[.18em] text-muted-foreground">A better way to connect</p>
          <div className="flex flex-wrap gap-x-7 gap-y-3 font-mono text-xs text-muted-foreground">{cities.map((city) => <span key={city}>{city}</span>)}</div>
        </div>
      </section>

      <section id="how-it-works" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-[.8fr_1.2fr]">
          <div><p className="eyebrow">The standard is higher</p><h2 className="mt-5 max-w-md text-balance text-4xl font-semibold tracking-[-.06em] sm:text-5xl">Where ambition meets opportunity.</h2></div>
          <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-3">
            {[['01', 'Curated, not crowded', 'We meet every engineer personally. Only the exceptional make it through.'], ['02', 'Human, all the way', 'A thoughtful match is more than a skills checklist. We learn what makes people tick.'], ['03', 'Built for the long run', 'No churn, no noise. Meaningful work with teams you can grow alongside.']].map(([number, title, body]) => <div key={number} className="bg-background p-6 sm:p-7"><span className="font-mono text-xs text-accent">{number}</span><h3 className="mt-12 text-lg font-medium tracking-[-.03em]">{title}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">{body}</p></div>)}
          </div>
        </div>
      </section>

      <section id="for-engineers" className="mx-5 rounded-[2rem] bg-primary px-6 py-16 text-primary-foreground sm:mx-8 sm:px-12 lg:mx-auto lg:max-w-7xl lg:px-20 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_.8fr] lg:items-end"><div><p className="eyebrow text-primary-foreground/55">For engineers</p><h2 className="mt-5 max-w-2xl text-balance text-4xl font-semibold tracking-[-.06em] sm:text-6xl">Your next opportunity should feel like a step up.</h2></div><div><p className="leading-7 text-primary-foreground/70">Join a private network of ambitious engineers from Albania and the wider region. Tell us where you want to go. We&apos;ll help you get there.</p><a href="#apply" className="mt-7 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-medium text-accent-foreground">Apply to join <ArrowUpRight className="size-4" /></a></div></div>
      </section>

      <section id="for-businesses" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-32"><div className="grid gap-12 lg:grid-cols-[1fr_.9fr] lg:items-center"><div><p className="eyebrow">For businesses</p><h2 className="mt-5 max-w-xl text-balance text-4xl font-semibold tracking-[-.06em] sm:text-5xl">The right person changes everything.</h2><p className="mt-6 max-w-lg text-lg leading-8 text-muted-foreground">Skip the endless search. Meet engineers who are ready to do their best work, anywhere in the world.</p><a href="#apply" className="mt-8 inline-flex items-center gap-2 text-sm font-medium underline decoration-accent decoration-2 underline-offset-4">Find your next engineer <ArrowUpRight className="size-4" /></a></div><div className="space-y-3">{['Deep technical vetting', 'Fast, thoughtful matching', 'Flexible engagement, lasting partnerships'].map((item) => <div key={item} className="flex items-center gap-4 border-b border-border py-5"><span className="flex size-8 items-center justify-center rounded-full bg-accent/15 text-accent"><Check className="size-4" /></span><span className="font-medium">{item}</span></div>)}<div className="mt-7 rounded-2xl border border-border bg-card p-6"><div className="flex items-center gap-1 text-accent"><Star className="size-4 fill-current" /><Star className="size-4 fill-current" /><Star className="size-4 fill-current" /><Star className="size-4 fill-current" /><Star className="size-4 fill-current" /></div><p className="mt-4 text-sm leading-6 text-muted-foreground">“The talent is exceptional. But the real difference is how well the match fits.”</p><p className="mt-4 font-mono text-[10px] uppercase tracking-[.15em] text-muted-foreground">Early partner / Tirana</p></div></div></div></section>

      <section id="apply" className="border-t border-border bg-secondary/35"><div className="mx-auto max-w-7xl px-5 py-20 text-center sm:px-8 lg:px-12 lg:py-28"><Users className="mx-auto size-6 text-accent" /><h2 className="mx-auto mt-5 max-w-2xl text-balance text-4xl font-semibold tracking-[-.06em] sm:text-6xl">The best work starts with a conversation.</h2><p className="mx-auto mt-6 max-w-md leading-7 text-muted-foreground">We&apos;re building the first private network for exceptional Balkan engineers.</p><a href="mailto:hello@artisaans.com" className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground">Start a conversation <ArrowUpRight className="size-4" /></a></div></section>

      <footer className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12"><span className="font-mono">© 2025 artisaans</span><span>Exceptional people, from here to everywhere.</span></footer>
    </main>
  )
}
