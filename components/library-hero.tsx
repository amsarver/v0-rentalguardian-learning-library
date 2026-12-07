import { ArrowRight } from 'lucide-react'
import { CATEGORIES, type CategoryId } from '@/lib/categories'

const CARD_STYLES: Record<CategoryId, { image: string; tint: string; text: string; pill: string }> = {
  damage: {
    image: '/images/living-modern.webp',
    tint: 'from-rg-navy/80 to-rg-navy-deep/95',
    text: 'text-primary-foreground',
    pill: 'bg-background text-foreground',
  },
  travel: {
    image: '/images/suitcase.webp',
    tint: 'from-rg-orange/85 to-rg-orange-deep/95',
    text: 'text-rg-graphite',
    pill: 'bg-rg-graphite text-primary-foreground',
  },
  billing: {
    image: '/images/beach-shore.webp',
    tint: 'from-rg-blue/80 to-rg-blue-ink/95',
    text: 'text-primary-foreground',
    pill: 'bg-background text-foreground',
  },
}

const CARD_TITLES: Record<CategoryId, string> = {
  damage: 'Damage Protection',
  travel: 'Travel Protection',
  billing: 'Billing & Payments',
}

interface LibraryHeroProps {
  counts: Partial<Record<CategoryId, number>>
  loading: boolean
}

export function LibraryHero({ counts, loading }: LibraryHeroProps) {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-rg-surface"
      aria-labelledby="hero-title"
    >
      <img
        src="/images/hero-beach.webp"
        alt=""
        className="absolute inset-0 -z-20 h-full w-full object-cover opacity-60 grayscale"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/90 via-background/70 to-rg-surface" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 pb-16 pt-12 sm:px-6 lg:px-8 lg:pt-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <h1
            id="hero-title"
            className="max-w-2xl text-4xl font-bold leading-tight tracking-tight text-foreground text-balance sm:text-5xl"
          >
            {'Training & Resources to Protect '}
            <span className="text-rg-blue-ink">Every Stay.</span>
          </h1>
          <div className="flex max-w-md flex-col gap-6">
            <p className="text-lg leading-relaxed text-muted-foreground text-pretty">
              Guides, presentations and interactive walkthroughs to help you get the most out of
              RentalGuardian protection programs.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#category-damage"
                className="inline-flex items-center gap-2 rounded-full bg-rg-coral px-6 py-3 text-base font-semibold text-primary-foreground shadow-lg shadow-rg-coral/30 transition-transform hover:-translate-y-0.5"
              >
                Browse Resources
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#faq"
                className="inline-flex items-center rounded-full border border-input bg-background/40 px-6 py-3 text-base font-semibold text-foreground backdrop-blur transition-colors hover:bg-background/80"
              >
                View the FAQ
              </a>
            </div>
          </div>
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-3">
          {CATEGORIES.map((category) => {
            const style = CARD_STYLES[category.id]
            const count = counts[category.id] ?? 0
            return (
              <li key={category.id}>
                <a
                  href={`#category-${category.id}`}
                  className={`group relative isolate flex h-72 flex-col items-center justify-between overflow-hidden rounded-2xl border border-primary-foreground/30 p-6 text-center shadow-2xl shadow-rg-navy-deep/20 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-1 ${style.text}`}
                >
                  <img
                    src={style.image}
                    alt=""
                    className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className={`absolute inset-0 -z-10 bg-gradient-to-b ${style.tint} backdrop-blur-[2px]`} aria-hidden="true" />
                  <div className="absolute inset-x-0 top-0 -z-10 h-1/2 bg-gradient-to-b from-primary-foreground/15 to-transparent" aria-hidden="true" />

                  <h2 className="text-lg font-semibold leading-snug">{CARD_TITLES[category.id]}</h2>
                  <p className="flex flex-col items-center">
                    <span className="text-6xl font-bold leading-none tracking-tight">
                      {loading ? '–' : count}
                    </span>
                    <span className="mt-2 text-sm opacity-90">
                      {count === 1 ? 'resource available' : 'resources available'}
                    </span>
                  </p>
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold shadow-md ${style.pill}`}>
                    Explore
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
