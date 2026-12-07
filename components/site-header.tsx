import { CATEGORIES } from '@/lib/categories'

const NAV_LABELS: Record<string, string> = {
  damage: 'Damage',
  travel: 'Travel',
  billing: 'Billing',
}

export function SiteHeader() {
  return (
    <>
      <div className="bg-rg-graphite text-primary-foreground/85">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-4 text-sm sm:px-6 lg:px-8">
          <p className="truncate">{"Training & resources for RentalGuardian partners"}</p>
          <div className="hidden items-center gap-6 md:flex">
            <a href="tel:+18888855550" className="transition-colors hover:text-primary-foreground">
              (888) 885-5550
            </a>
            <a href="mailto:sales@rentalguardian.com" className="transition-colors hover:text-primary-foreground">
              sales@rentalguardian.com
            </a>
            <a href="mailto:support@rentalguardian.com" className="transition-colors hover:text-primary-foreground">
              support@rentalguardian.com
            </a>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex h-17 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
          <a href="#top" className="flex items-center gap-4">
            <img src="/images/rg-logo.svg" alt="RentalGuardian.com by Inhabit" className="h-11 w-auto" />
            <span className="hidden h-8 w-px bg-border sm:block" aria-hidden="true" />
            <span className="hidden text-base font-semibold text-foreground sm:block">Learning Library</span>
          </a>

          <nav aria-label="Library sections" className="hidden items-center gap-7 lg:flex">
            {CATEGORIES.map((category) => (
              <a
                key={category.id}
                href={`#category-${category.id}`}
                className="text-[15px] text-foreground transition-colors hover:text-rg-blue-ink"
              >
                {NAV_LABELS[category.id] ?? category.label}
              </a>
            ))}
            <a href="#faq" className="text-[15px] text-foreground transition-colors hover:text-rg-blue-ink">
              FAQ
            </a>
          </nav>

          <a
            href="#contact-us"
            className="inline-flex items-center rounded-full bg-rg-coral px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-rg-coral/25 transition-transform hover:-translate-y-0.5"
          >
            Contact Us
          </a>
        </div>
      </header>
    </>
  )
}
