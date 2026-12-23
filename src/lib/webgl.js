/**
 * Safely detects whether the browser environment supports WebGL rendering.
 * Follows Three.js WebGL capability checks without throwing in headless or SSR environments.
 */
export function isWebGLAvailable() {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false
  }

  try {
    const canvas = document.createElement('canvas')
    const hasContext =
      typeof window.WebGL2RenderingContext !== 'undefined' &&
      Boolean(canvas.getContext('webgl2'))
    if (hasContext) {
      return true
    }

    return (
      typeof window.WebGLRenderingContext !== 'undefined' &&
      Boolean(canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    )
  } catch {
    return false
  }
}
