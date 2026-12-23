import { cn } from '@/lib/utils'

/**
 * Displays supplied project landing-page media framed cleanly inside a dark
 * editorial viewport, or an intentional architectural typographic fallback
 * when media is unavailable.
 */
export function ProjectCover({ project, className, showIndexOverlay = false }) {
  if (project.imageUrl) {
    return (
      <div
        className={cn(
          'relative aspect-[16/9] w-full overflow-hidden border-b border-rule bg-canvas',
          className,
        )}
      >
        <img
          src={project.imageUrl}
          alt={project.imageAlt ?? `${project.title} project preview`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
        {/* Subtle dark edge integration so bright app screenshots sit naturally in the dark canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas/80 via-transparent to-canvas/15 ring-1 ring-inset ring-white/10"
        />
        {showIndexOverlay && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.14em]"
          >
            <span className="rounded-xs border border-rule bg-canvas/88 px-2 py-0.5 text-ink backdrop-blur-sm">
              {project.index} // {project.category}
            </span>
            <span className="rounded-xs border border-signal/35 bg-canvas/88 px-2 py-0.5 text-signal backdrop-blur-sm">
              {project.status}
            </span>
          </div>
        )}
      </div>
    )
  }

  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden border-b border-rule bg-canvas p-5 hero-grid-surface',
        className,
      )}
    >
      {/* Architectural corner bracket accent */}
      <div className="pointer-events-none absolute right-5 top-5 h-3 w-3 border-r-2 border-t-2 border-signal" />
      <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full border border-rule/70" />

      <div className="relative z-10 flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
        <span>CASE STUDY // {project.index}</span>
        <span>{project.isPlaceholder ? 'PENDING INPUT' : project.status}</span>
      </div>

      <div className="relative z-10 space-y-1.5">
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-signal">
          {project.category}
        </p>
        <p className="font-display-editorial text-2xl font-bold uppercase tracking-tight text-ink sm:text-3xl">
          {project.title}
        </p>
      </div>
    </div>
  )
}
