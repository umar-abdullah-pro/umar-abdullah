import { ArrowDownRight, ArrowRight } from 'lucide-react'
import { PROFILE } from '@/data/portfolio'
import { Button } from '@/components/ui/button'
import { HeroArtwork } from '@/components/hero/HeroArtwork'

export function HeroSection({ isRevealed = true, scenesActive = true }) {
  const stageClass = isRevealed ? 'hero-stage-visible' : 'hero-stage-hidden'

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative border-b border-rule py-14 sm:py-20 lg:py-24"
    >
      <div className="site-frame grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        <div className="relative z-10 flex flex-col items-start gap-6">
          <div
            style={{ transitionDelay: isRevealed ? '60ms' : '0ms' }}
            className={`hero-stage-item ${stageClass} relative inline-flex flex-wrap items-center gap-2.5 rounded-xs border border-rule border-l-2 border-l-signal bg-panel/80 px-3.5 py-2 backdrop-blur-sm`}
          >
            <span
              aria-hidden="true"
              className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-signal"
            >
              [AVAILABLE]
            </span>
            <span aria-hidden="true" className="hidden h-3.5 w-px bg-rule sm:inline-block" />
            <span className="font-mono text-[11px] uppercase tracking-[0.09em] text-ink sm:text-xs">
              {PROFILE.availability}
            </span>
          </div>

          <div
            style={{ transitionDelay: isRevealed ? '140ms' : '0ms' }}
            className={`hero-stage-item ${stageClass} space-y-3`}
          >
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-signal sm:text-sm">
              01 // {PROFILE.role}
            </p>
            <h1
              id="hero-heading"
              className="font-display-editorial text-4xl font-bold uppercase text-ink sm:text-5xl lg:text-[3.5rem] xl:text-[4.15rem]"
            >
              {PROFILE.name}
            </h1>
          </div>

          <p
            style={{ transitionDelay: isRevealed ? '220ms' : '0ms' }}
            className={`hero-stage-item ${stageClass} max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg`}
          >
            {PROFILE.positioning}
          </p>

          <div
            style={{ transitionDelay: isRevealed ? '300ms' : '0ms' }}
            className={`hero-stage-item ${stageClass} flex flex-wrap items-center gap-3.5 pt-2`}
          >
            <Button
              asChild
              size="lg"
              className="bg-signal font-mono text-xs uppercase tracking-[0.12em] text-signal-ink hover:bg-signal/90"
            >
              <a href="#work" data-cursor-label="EXPLORE">
                Explore projects
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </Button>

            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-rule bg-panel/85 font-mono text-xs uppercase tracking-[0.12em] text-ink backdrop-blur-sm hover:border-signal/60 hover:bg-panel-hover hover:text-ink"
            >
              <a href="#contact" data-cursor-label="CONTACT">
                Get in touch
              </a>
            </Button>
          </div>

          <a
            href="#work"
            data-cursor-label="SCROLL"
            style={{ transitionDelay: isRevealed ? '380ms' : '0ms' }}
            className={`hero-stage-item ${stageClass} mt-4 hidden items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted transition-colors hover:text-signal lg:inline-flex`}
          >
            <ArrowDownRight className="size-3.5 text-signal" aria-hidden="true" />
            <span>Scroll to selected work</span>
          </a>
        </div>

        <div
          style={{ transitionDelay: isRevealed ? '180ms' : '0ms' }}
          className={`hero-stage-item ${stageClass}`}
        >
          <HeroArtwork active={scenesActive} />
        </div>
      </div>
    </section>
  )
}
