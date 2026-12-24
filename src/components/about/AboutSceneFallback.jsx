import { cn } from '@/lib/utils'

/**
 * Floating editorial SVG fallback mirroring the About 3D architecture core
 * without any box border or text overlays.
 */
export function AboutSceneFallback({ className, mode = 'static' }) {
  return (
    <div
      aria-hidden="true"
      data-testid="about-scene-fallback"
      data-scene-mode={mode}
      className={cn(
        'relative flex h-full w-full items-center justify-center select-none',
        className,
      )}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(198, 255, 77, 0.075) 0%, rgba(198, 255, 77, 0.015) 36%, transparent 66%)',
        }}
      />

      <svg
        viewBox="0 0 360 360"
        className="relative z-10 h-[86%] w-[86%] max-h-[360px] max-w-[360px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer rotated wireframe square */}
        <rect
          x="96"
          y="96"
          width="168"
          height="168"
          transform="rotate(24 180 180)"
          stroke="#4C5950"
          strokeOpacity="0.65"
          strokeWidth="1.15"
        />

        {/* Tilted orbital ellipses */}
        <ellipse
          cx="180"
          cy="180"
          rx="136"
          ry="48"
          transform="rotate(-22 180 180)"
          stroke="#4A564D"
          strokeWidth="1.1"
        />
        <ellipse
          cx="180"
          cy="180"
          rx="148"
          ry="44"
          transform="rotate(38 180 180)"
          stroke="#C6FF4D"
          strokeOpacity="0.4"
          strokeWidth="1"
        />

        {/* Central faceted core */}
        <polygon
          points="180,118 234,149 234,211 180,242 126,211 126,149"
          fill="#151916"
          stroke="#67776C"
          strokeWidth="1.25"
        />
        <polygon
          points="180,152 204,180 180,208 156,180"
          fill="#0B0D0C"
          stroke="#C6FF4D"
          strokeOpacity="0.72"
          strokeWidth="1.2"
        />
        <polygon points="180,171 189,180 180,189 171,180" fill="#C6FF4D" />

        {/* Orbital crystal signal markers */}
        <polygon points="306,129 312,135 306,141 300,135" fill="#C6FF4D" />
        <polygon points="62,250 67,255 62,260 57,255" fill="#F4F5F0" fillOpacity="0.8" />
      </svg>
    </div>
  )
}
