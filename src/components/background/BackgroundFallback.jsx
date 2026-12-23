/**
 * Subtle static ambient backdrop used when WebGL is unavailable, on compact
 * mobile viewports, or when reduced-motion preferences are enabled.
 */
export function BackgroundFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="absolute inset-0 hero-grid-surface opacity-45" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 75% 55% at 62% 24%, rgba(198, 255, 77, 0.055) 0%, rgba(21, 25, 22, 0.35) 45%, rgba(11, 13, 12, 0.94) 85%)',
        }}
      />
    </div>
  )
}
