import { PROFILE } from '@/data/portfolio'
import { AboutArtwork } from '@/components/about/AboutArtwork'
import { Reveal3D } from '@/components/motion/Reveal3D'

export function AboutSection({ scenesActive = true }) {
  return (
    <section id="about" aria-labelledby="about-heading" className="border-b border-rule py-16 sm:py-24">
      <div className="site-frame grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-16">
        <Reveal3D direction="left" className="space-y-6">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-signal">
              03 // About
            </p>
            <h2
              id="about-heading"
              className="font-display-editorial text-3xl font-bold uppercase text-ink sm:text-4xl lg:text-5xl"
            >
              Engineering Applied AI & Web Systems
            </h2>
          </div>

          <p className="max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
            {PROFILE.bio}
          </p>

          <div className="inline-flex flex-wrap items-center gap-3 rounded-xs border border-rule border-l-2 border-l-signal bg-panel/85 px-4 py-3 backdrop-blur-sm">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-signal">
              Availability
            </span>
            <span className="text-sm text-ink">{PROFILE.availability}</span>
          </div>
        </Reveal3D>

        <AboutArtwork active={scenesActive} />
      </div>
    </section>
  )
}
