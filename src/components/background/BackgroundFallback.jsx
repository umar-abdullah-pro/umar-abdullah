/**
 * Calm dark ambient fallback used when WebGL is unavailable, on compact
 * mobile viewports, or when reduced-motion preferences are enabled.
 */
export function BackgroundFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-canvas"
    >
      <div className="absolute inset-0 hero-grid-surface opacity-25" />
    </div>
  )
}
