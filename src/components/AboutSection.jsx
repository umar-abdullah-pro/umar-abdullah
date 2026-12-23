import { PROFILE } from '@/data/portfolio'

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-heading" className="border-b border-rule py-16 sm:py-24">
      <div className="site-frame grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-16">
        <div className="space-y-6">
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
        </div>

        {/* Quiet geometric line motif echoing the hero intelligence core */}
        <div
          aria-hidden="true"
          className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-lg border border-rule bg-panel/65 p-6 backdrop-blur-sm hero-grid-surface"
        >
          <svg
            viewBox="0 0 320 240"
            className="h-full w-full max-w-[300px]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect
              x="24"
              y="24"
              width="272"
              height="192"
              rx="4"
              stroke="#303832"
              strokeWidth="1"
            />
            <circle cx="160" cy="120" r="68" stroke="#303832" strokeWidth="1" strokeDasharray="4 4" />
            <ellipse
              cx="160"
              cy="120"
              rx="92"
              ry="34"
              transform="rotate(-18 160 120)"
              stroke="#4A564D"
              strokeWidth="1.1"
            />
            <polygon
              points="160,82 194,102 194,138 160,158 126,138 126,102"
              fill="#0B0D0C"
              stroke="#A5ADA6"
              strokeOpacity="0.5"
              strokeWidth="1.2"
            />
            <polygon
              points="160,113 167,120 160,127 153,120"
              fill="#C6FF4D"
            />
            <polygon
              points="244,87 249,92 244,97 239,92"
              fill="#C6FF4D"
            />
          </svg>
          <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted">
            <span>END-TO-END DELIVERY</span>
            <span>AI // FULL STACK</span>
          </div>
        </div>
      </div>
    </section>
  )
}
