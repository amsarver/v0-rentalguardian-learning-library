'use client'

import { FileText, Calendar, HardDrive, Presentation, MousePointerClick, ArrowRight } from 'lucide-react'

interface PresentationData {
  url: string
  pathname: string
  title: string
  uploadedAt: string
  size: number
  fileType: 'pdf' | 'powerpoint' | 'link'
}

interface PresentationCardProps {
  presentation: PresentationData
  onClick: () => void
}

export function PresentationCard({ presentation, onClick }: PresentationCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  const formatSize = (bytes: number) => {
    const mb = bytes / 1024 / 1024
    return mb >= 1 ? `${mb.toFixed(1)} MB` : `${(bytes / 1024).toFixed(0)} KB`
  }

  const isPowerPoint = presentation.fileType === 'powerpoint'
  const isLink = presentation.fileType === 'link'

  const iconWrapperClass = isLink
    ? 'bg-gradient-to-br from-rg-blue to-rg-blue-ink text-primary-foreground'
    : isPowerPoint
      ? 'bg-gradient-to-br from-rg-orange to-rg-orange-deep text-foreground'
      : 'bg-gradient-to-br from-rg-navy to-rg-navy-deep text-primary-foreground'

  const typeLabel = isLink ? 'Interactive Guide' : isPowerPoint ? 'PowerPoint' : 'PDF'

  return (
    <button
      onClick={onClick}
      className="group w-full text-left bg-card rounded-2xl border border-border p-5 shadow-sm transition-all duration-300 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-0.5 hover:border-rg-blue/40 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <div className="flex items-center gap-4">
        <div
          className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center shadow-md ring-1 ring-inset ring-primary-foreground/20 ${iconWrapperClass}`}
        >
          {isLink ? (
            <MousePointerClick className="h-5 w-5" aria-hidden="true" />
          ) : isPowerPoint ? (
            <Presentation className="h-5 w-5" aria-hidden="true" />
          ) : (
            <FileText className="h-5 w-5" aria-hidden="true" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-foreground group-hover:text-rg-blue-ink transition-colors truncate">
            {presentation.title}
          </h3>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
            <span className="text-xs font-semibold uppercase tracking-wider text-rg-blue-ink">
              {typeLabel}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              {formatDate(presentation.uploadedAt)}
            </span>
            {!isLink && (
              <span className="flex items-center gap-1">
                <HardDrive className="h-3.5 w-3.5" aria-hidden="true" />
                {formatSize(presentation.size)}
              </span>
            )}
          </div>
        </div>
        <span className="flex-shrink-0 inline-flex items-center gap-1.5 rounded-full border border-input px-4 py-1.5 text-xs font-semibold text-foreground transition-colors group-hover:border-rg-graphite group-hover:bg-rg-graphite group-hover:text-primary-foreground">
          View
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </div>
    </button>
  )
}
