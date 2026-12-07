'use client'

import { useState, useEffect, useCallback } from 'react'
import { BookOpen, Loader2, ShieldCheck, Plane, CreditCard, MapPin, Phone, Mail } from 'lucide-react'
import { PresentationCard } from '@/components/presentation-card'
import { PresentationViewer } from '@/components/presentation-viewer'
import { ChatWidget } from '@/components/chat-widget'
import { QASection } from '@/components/qa-section'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { LibraryHero } from '@/components/library-hero'
import { CATEGORIES, resolveCategory, resolveOrder, type CategoryId } from '@/lib/categories'
import { STATIC_RESOURCES } from '@/lib/static-resources'

interface Presentation {
  url: string
  pathname: string
  title: string
  uploadedAt: string
  size: number
  fileType: 'pdf' | 'powerpoint' | 'link'
  category?: CategoryId
}

// External interactive resources (not stored in Blob) that open in the embedded
// viewer. Mapped from the shared definition so the library UI, FAQ generator,
// and chat assistant all stay synced to the same source of truth.
const STATIC_PRESENTATIONS: Presentation[] = STATIC_RESOURCES.map((r) => ({
  url: r.url,
  pathname: r.pathname,
  title: r.title,
  uploadedAt: new Date().toISOString(),
  size: 0,
  fileType: r.fileType,
  category: r.category,
}))

const CATEGORY_ICONS: Record<CategoryId, typeof ShieldCheck> = {
  damage: ShieldCheck,
  travel: Plane,
  billing: CreditCard,
}

export default function LearningLibraryPage() {
  const [presentations, setPresentations] = useState<Presentation[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedPresentation, setSelectedPresentation] = useState<Presentation | null>(null)
  const [qaRefreshTrigger, setQaRefreshTrigger] = useState(0)

  const fetchPresentations = useCallback(async () => {
    try {
      const response = await fetch('/api/presentations/list')
      if (response.ok) {
        const data = await response.json()
        
        // Merge with localStorage metadata (for title/description)
        const localData = JSON.parse(localStorage.getItem('rg-presentations') || '[]')
        const localMap = new Map(localData.map((p: Presentation & { description?: string }) => [p.url, p]))
        
        // Only use presentations that exist in Blob storage
        const blobUrls = new Set(data.presentations.map((p: Presentation) => p.url))
        
        const merged = data.presentations.map((p: Presentation) => {
          const local = localMap.get(p.url)
          // Check for custom title overrides
          const customTitles = JSON.parse(localStorage.getItem('rg-custom-titles') || '{}')
          const customTitle = Object.entries(customTitles).find(([key]) => p.title.includes(key))?.[1] as string | undefined

          const resolvedTitle = local
            ? customTitle || (local as Presentation).title || p.title
            : customTitle || p.title
          const category = resolveCategory(p.url, resolvedTitle)

          if (local) {
            return { ...p, title: resolvedTitle, description: (local as Presentation & { description?: string }).description, category }
          }
          return { ...p, title: resolvedTitle, category }
        })
        
        // Clean up localStorage by removing entries that no longer exist in Blob
        const cleanedLocalData = localData.filter((p: Presentation) => blobUrls.has(p.url))
        localStorage.setItem('rg-presentations', JSON.stringify(cleanedLocalData))
        
        setPresentations([...merged, ...STATIC_PRESENTATIONS])
      }
    } catch (error) {
      console.error('Error fetching presentations:', error)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchPresentations()
  }, [fetchPresentations])

  const counts = CATEGORIES.reduce<Partial<Record<CategoryId, number>>>((acc, category) => {
    acc[category.id] = presentations.filter((p) => (p.category ?? 'damage') === category.id).length
    return acc
  }, {})

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SiteHeader />
      <LibraryHero counts={counts} loading={loading} />

      <main className="flex-1 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="h-8 w-8 animate-spin text-rg-blue" aria-label="Loading resources" />
            </div>
          ) : presentations.length === 0 ? (
            <div className="text-center py-20 bg-rg-surface rounded-2xl border border-border">
              <div className="w-16 h-16 bg-rg-blue/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-8 w-8 text-rg-blue-ink" />
              </div>
              <h2 className="text-lg font-semibold text-foreground mb-2">No presentations yet</h2>
              <p className="text-muted-foreground">
                Check back soon for training materials and resources.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-16">
              {CATEGORIES.map((category) => {
                const items = presentations
                  .filter((p) => (p.category ?? 'damage') === category.id)
                  .sort((a, b) => resolveOrder(a.title) - resolveOrder(b.title))
                const CategoryIcon = CATEGORY_ICONS[category.id]

                return (
                  <section
                    key={category.id}
                    id={`category-${category.id}`}
                    aria-labelledby={`category-${category.id}-title`}
                    className="scroll-mt-28"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <span className="h-0.5 w-6 rounded-full bg-gradient-to-r from-rg-blue to-rg-orange" aria-hidden="true" />
                      <CategoryIcon className="h-4 w-4 text-rg-blue-ink" aria-hidden="true" />
                      <span className="text-xs font-semibold uppercase tracking-widest text-rg-blue-ink">
                        {items.length} {items.length === 1 ? 'Resource' : 'Resources'}
                      </span>
                    </div>
                    <h2
                      id={`category-${category.id}-title`}
                      className="text-3xl font-bold tracking-tight text-foreground text-balance sm:text-4xl"
                    >
                      {category.label}
                    </h2>
                    <p className="mt-3 mb-8 max-w-2xl text-base leading-relaxed text-muted-foreground text-pretty">
                      {category.description}
                    </p>

                    {items.length === 0 ? (
                      <div className="text-center py-10 bg-rg-surface rounded-2xl border border-dashed border-input">
                        <p className="text-sm text-muted-foreground">
                          No resources in this category yet.
                        </p>
                      </div>
                    ) : (
                      <div className="grid gap-4 lg:grid-cols-2">
                        {items.map((presentation) => (
                          <PresentationCard
                            key={presentation.pathname}
                            presentation={presentation}
                            onClick={() => setSelectedPresentation(presentation)}
                          />
                        ))}
                      </div>
                    )}
                  </section>
                )
              })}
            </div>
          )}
        </div>

        <div className="bg-rg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex flex-col gap-10">
            <div id="faq" className="scroll-mt-28">
              <QASection refreshTrigger={qaRefreshTrigger} />
            </div>

            <section aria-labelledby="contact-us-title" id="contact-us" className="scroll-mt-28">
              <div className="bg-card rounded-2xl border border-border p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-3">
                  <span className="h-0.5 w-6 rounded-full bg-gradient-to-r from-rg-blue to-rg-orange" aria-hidden="true" />
                  <span className="text-xs font-semibold uppercase tracking-widest text-rg-blue-ink">Get in touch</span>
                </div>
                <h2 id="contact-us-title" className="text-2xl font-bold tracking-tight text-foreground mb-8">
                  Contact Us
                </h2>
                <div className="grid gap-6 sm:grid-cols-3">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 shrink-0 bg-rg-blue/10 rounded-full flex items-center justify-center">
                      <MapPin className="h-5 w-5 text-rg-blue-ink" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground mb-1">Address</p>
                      <address className="text-sm text-muted-foreground not-italic leading-relaxed">
                        RentalGuardian
                        <br />
                        4605 Duke Drive #300
                        <br />
                        Mason, Ohio 45040
                      </address>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 shrink-0 bg-rg-blue/10 rounded-full flex items-center justify-center">
                      <Phone className="h-5 w-5 text-rg-blue-ink" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground mb-1">Support</p>
                      <a
                        href="tel:+18888855550"
                        className="text-sm text-muted-foreground hover:text-rg-blue-ink transition-colors"
                      >
                        (888) 885-5550
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 shrink-0 bg-rg-blue/10 rounded-full flex items-center justify-center">
                      <Mail className="h-5 w-5 text-rg-blue-ink" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground mb-1">Email</p>
                      <div className="flex flex-col gap-1">
                        <a
                          href="mailto:Sales@rentalguardian.com"
                          className="text-sm text-muted-foreground hover:text-rg-blue-ink transition-colors"
                        >
                          Sales@rentalguardian.com
                        </a>
                        <a
                          href="mailto:Support@rentalguardian.com"
                          className="text-sm text-muted-foreground hover:text-rg-blue-ink transition-colors"
                        >
                          Support@rentalguardian.com
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      <SiteFooter />

      {selectedPresentation && (
        <PresentationViewer
          url={selectedPresentation.url}
          pathname={selectedPresentation.pathname}
          title={selectedPresentation.title}
          fileType={selectedPresentation.fileType}
          onClose={() => setSelectedPresentation(null)}
        />
      )}

      {/* AI Chat Widget */}
      <ChatWidget />
    </div>
  )
}
