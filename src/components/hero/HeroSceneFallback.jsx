import { cn } from '@/lib/utils'

/**
 * Precision editorial SVG composition mirroring the 3D intelligence core.
 * Used when WebGL is unavailable, on compact mobile viewports, during lazy load,
 * or as a calm static visual anchor.
 */
export function HeroSceneFallback({ className, label = 'SYSTEM CORE // 01' }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'relative flex h-full w-full items-center justify-center overflow-hidden rounded-lg border border-rule/80 bg-panel/60 hero-grid-surface select-none',
        className,
      )}
    >
      {/* Restrained atmospheric backlight */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 55% 48%, rgba(198, 255, 77, 0.08) 0%, rgba(21, 25, 22, 0.45) 45%, rgba(11, 13, 12, 0.92) 82%)',
        }}
      />

      <svg
        viewBox="0 0 420 420"
        className="relative z-10 h-[86%] w-[86%] max-h-[420px] max-w-[420px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer precision reticle rings */}
        <circle
          cx="210"
          cy="210"
          r="164"
          stroke="#303832"
          strokeWidth="1"
          strokeDasharray="3 6"
        />
        <circle cx="210" cy="210" r="126" stroke="#303832" strokeWidth="1" />

        {/* Tilted orbital ellipses */}
        <ellipse
          cx="210"
          cy="210"
          rx="158"
          ry="58"
          transform="rotate(-24 210 210)"
          stroke="#47544A"
          strokeWidth="1.15"
        />
        <ellipse
          cx="210"
          cy="210"
          rx="152"
          ry="52"
          transform="rotate(34 210 210)"
          stroke="#303832"
          strokeWidth="1"
        />
        <ellipse
          cx="210"
          cy="210"
          rx="118"
          ry="38"
          transform="rotate(82 210 210)"
          stroke="#C6FF4D"
          strokeOpacity="0.45"
          strokeWidth="1"
        />

        {/* Faceted central core geometry */}
        <polygon
          points="210,126 282,168 282,252 210,294 138,252 138,168"
          fill="#151916"
          stroke="#A5ADA6"
          strokeOpacity="0.55"
          strokeWidth="1.25"
        />
        <polygon
          points="210,148 264,179 264,241 210,272 156,241 156,179"
          fill="#1D231F"
          stroke="#303832"
          strokeWidth="1"
        />
        {/* Internal facet lines */}
        <path
          d="M210 126L210 294M138 168L282 252M282 168L138 252"
          stroke="#303832"
          strokeWidth="1"
        />
        <polygon
          points="210,180 236,210 210,240 184,210"
          fill="#0B0D0C"
          stroke="#C6FF4D"
          strokeOpacity="0.7"
          strokeWidth="1.25"
        />
        <circle cx="210" cy="210" r="6" fill="#C6FF4D" />

        {/* Sparse acid-green signal nodes along orbits */}
        <circle cx="352" cy="146" r="4.5" fill="#C6FF4D" />
        <circle cx="352" cy="146" r="9" stroke="#C6FF4D" strokeOpacity="0.35" strokeWidth="1" />
        <circle cx="88" cy="272" r="3.5" fill="#C6FF4D" />
        <circle cx="226" cy="94" r="3" fill="#F4F5F0" fillOpacity="0.75" />
      </svg>

      {/* Subtle corner coordinate metadata */}
      <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted/75">
        <span>{label}</span>
        <span>3D // STATIC</span>
      </div>
    </div>
  )
}
