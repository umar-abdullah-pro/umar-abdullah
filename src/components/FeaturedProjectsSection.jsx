import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { PROJECTS } from '@/data/portfolio'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { ProjectCover } from '@/components/ProjectCover'
import { Reveal3D } from '@/components/motion/Reveal3D'
import { Tilt3DCard } from '@/components/motion/Tilt3DCard'

const SCATTER_PLACEMENTS = [
  'self-start md:ml-[2%] lg:ml-[5%] md:rotate-[-2.5deg]',
  'self-end md:ml-auto md:mr-[2%] lg:mr-[6%] md:mt-6 lg:-mt-24 md:rotate-[2.6deg]',
  'self-start ml-[4%] md:ml-[12%] lg:ml-[18%] md:mt-6 lg:-mt-20 md:rotate-[-1.7deg]',
]

function buildCurvyConnector(points) {
  if (points.length < 2) return ''

  let d = `M ${points[0].x.toFixed(1)} ${points[0].y.toFixed(1)}`
  for (let i = 0; i < points.length - 1; i += 1) {
    const a = points[i]
    const b = points[i + 1]
    const dx = b.x - a.x
    const dy = b.y - a.y
    const sway = i % 2 === 0 ? 1 : -1

    // Wide organic S-curve control points sweeping through the open space
    const c1x = a.x + dx * 0.58 + sway * 70
    const c1y = a.y + dy * 0.14 - 45
    const c2x = a.x + dx * 0.42 - sway * 70
    const c2y = a.y + dy * 0.86 + 45

    d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`
  }
  return d
}

export function FeaturedProjectsSection() {
  const stageRef = useRef(null)
  const cardRefs = useRef([])
  const [connector, setConnector] = useState({
    width: 0,
    height: 0,
    path: '',
  })

  const measureConnector = useCallback(() => {
    const stage = stageRef.current
    if (!stage) return

    const stageRect = stage.getBoundingClientRect()
    if (stageRect.width === 0 || stageRect.height === 0) return

    const centers = cardRefs.current
      .slice(0, PROJECTS.length)
      .map((node) => {
        if (!node) return null
        const rect = node.getBoundingClientRect()
        return {
          x: rect.left - stageRect.left + rect.width * 0.5,
          y: rect.top - stageRect.top + rect.height * 0.5,
        }
      })
      .filter(Boolean)

    if (centers.length < 2) return

    setConnector({
      width: stageRect.width,
      height: stageRect.height,
      path: buildCurvyConnector(centers),
    })
  }, [])

  useLayoutEffect(() => {
    measureConnector()
  }, [measureConnector])

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return

    let observer = null
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => measureConnector())
      observer.observe(stage)
      for (const node of cardRefs.current) {
        if (node) observer.observe(node)
      }
    }

    window.addEventListener('resize', measureConnector)
    return () => {
      if (observer) observer.disconnect()
      window.removeEventListener('resize', measureConnector)
    }
  }, [measureConnector])

  return (
    <section id="work" aria-labelledby="work-heading" className="border-b border-rule py-16 sm:py-24">
      <div className="site-frame space-y-10">
        <Reveal3D className="flex flex-col justify-between gap-4 border-b border-rule pb-6 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-signal">
              02 // Selected Work
            </p>
            <h2
              id="work-heading"
              className="font-display-editorial text-3xl font-bold uppercase text-ink sm:text-4xl lg:text-5xl"
            >
              Featured Projects
            </h2>
          </div>

          <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
            0{PROJECTS.length} Case Studies
          </p>
        </Reveal3D>

        <div
          ref={stageRef}
          className="relative flex flex-col gap-12 py-4 md:gap-0 md:py-6"
        >
          {/* Sweeping curvy spline connecting the staggered cards */}
          {connector.path && (
            <svg
              aria-hidden="true"
              width={connector.width}
              height={connector.height}
              viewBox={`0 0 ${connector.width} ${connector.height}`}
              fill="none"
              className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible"
            >
              <path
                d={connector.path}
                stroke="#C6FF4D"
                strokeOpacity="0.14"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <path
                d={connector.path}
                stroke="#C6FF4D"
                strokeOpacity="0.55"
                strokeWidth="1.5"
                strokeDasharray="7 7"
                strokeLinecap="round"
              />
            </svg>
          )}

          {PROJECTS.map((project, index) => (
            <div
              key={project.slug}
              ref={(el) => {
                cardRefs.current[index] = el
              }}
              className={[
                'relative z-10 w-full max-w-[300px] sm:max-w-[320px] transition-transform duration-300 ease-out hover:z-20 hover:rotate-0 hover:-translate-y-1',
                SCATTER_PLACEMENTS[index % SCATTER_PLACEMENTS.length],
              ].join(' ')}
            >
              <Reveal3D delay={index * 90} direction={index % 2 === 0 ? 'left' : 'right'}>
                <Tilt3DCard maxTilt={7}>
                  <Card className="group flex flex-col overflow-hidden rounded-lg border-rule bg-panel/90 py-0 shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-sm transition-colors hover:border-signal/60 hover:bg-panel-hover/95">
                <Link
                  to={`/projects/${project.slug}`}
                  aria-label={`Open ${project.title} case study`}
                  data-cursor-label="VIEW CASE"
                  className="block focus-visible:outline-none"
                >
                  <ProjectCover project={project} />
                </Link>

                <CardHeader className="gap-2 px-4 pt-4 pb-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                      {project.index}
                    </span>
                    <Badge
                      variant="outline"
                      className="border-rule bg-canvas/80 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted"
                    >
                      {project.status}
                    </Badge>
                  </div>

                  <CardTitle className="font-display-editorial text-lg font-bold uppercase tracking-tight text-ink sm:text-xl">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="underline-offset-4 hover:underline focus-visible:underline"
                    >
                      {project.title}
                    </Link>
                  </CardTitle>
                </CardHeader>

                <CardContent className="flex flex-1 flex-col justify-between gap-3.5 px-4 pt-2.5 pb-0">
                  <p className="text-[13px] leading-relaxed text-ink-muted">
                    {project.summary}
                  </p>

                  <div className="flex flex-wrap gap-1.5" aria-label="Technologies used">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="rounded-sm border border-rule/80 bg-canvas px-2 py-0.5 font-mono text-[10px] font-normal text-ink"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>

                <CardFooter className="mt-4 flex items-center justify-between gap-3 border-t border-rule/80 px-4 py-3">
                  <Link
                    to={`/projects/${project.slug}`}
                    data-cursor-label="VIEW CASE"
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink underline decoration-signal underline-offset-4 transition-colors hover:text-signal"
                  >
                    <span>View case study</span>
                    <ArrowRight className="size-3.5 text-signal" aria-hidden="true" />
                  </Link>

                  {(project.demoUrl || project.repoUrl) && (
                    <div className="flex items-center gap-2.5">
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor-label="DEMO"
                          className="inline-flex items-center gap-0.5 font-mono text-[11px] uppercase tracking-wider text-ink-muted hover:text-ink"
                        >
                          <span>Demo</span>
                          <ArrowUpRight className="size-3" aria-hidden="true" />
                        </a>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor-label="REPO"
                          className="inline-flex items-center gap-0.5 font-mono text-[11px] uppercase tracking-wider text-ink-muted hover:text-ink"
                        >
                          <span>Repo</span>
                          <ArrowUpRight className="size-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}
                </CardFooter>
                  </Card>
                </Tilt3DCard>
              </Reveal3D>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
