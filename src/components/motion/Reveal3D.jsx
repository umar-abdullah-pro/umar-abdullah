import { useEffect, useRef, useState } from 'react'
import { useScenePreferences } from '@/hooks/useScenePreferences'

const HIDDEN_TRANSFORMS = {
  up: 'perspective(1100px) translate3d(0, 28px, -36px) rotateX(8deg) scale(0.97)',
  left: 'perspective(1100px) translate3d(-28px, 14px, -30px) rotateY(7deg) scale(0.97)',
  right: 'perspective(1100px) translate3d(28px, 14px, -30px) rotateY(-7deg) scale(0.97)',
  depth: 'perspective(1100px) translate3d(0, 12px, -64px) rotateX(4deg) scale(0.94)',
}

/**
 * GPU-composited 3D perspective scroll-reveal wrapper.
 * Immediately reveals without motion when reduced-motion is preferred
 * or when IntersectionObserver is unavailable.
 */
export function Reveal3D({
  children,
  className = '',
  delay = 0,
  direction = 'up',
}) {
  const ref = useRef(null)
  const { prefersReducedMotion } = useScenePreferences()
  const [visible, setVisible] = useState(
    () => prefersReducedMotion || typeof IntersectionObserver === 'undefined',
  )

  useEffect(() => {
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      return
    }

    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [prefersReducedMotion])

  const isShown = visible || prefersReducedMotion
  const hiddenTransform = HIDDEN_TRANSFORMS[direction] ?? HIDDEN_TRANSFORMS.up

  return (
    <div
      ref={ref}
      className={className}
      style={
        prefersReducedMotion
          ? undefined
          : {
              opacity: isShown ? 1 : 0,
              transform: isShown
                ? 'perspective(1100px) translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg) scale(1)'
                : hiddenTransform,
              transition: `opacity 650ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform 780ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms`,
              willChange: isShown ? 'auto' : 'opacity, transform',
            }
      }
    >
      {children}
    </div>
  )
}
