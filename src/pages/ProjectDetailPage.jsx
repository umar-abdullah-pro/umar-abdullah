import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import {
  PROFILE,
  getAdjacentProjects,
  getProjectBySlug,
} from '@/data/portfolio'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { ProjectCover } from '@/components/ProjectCover'
import { Reveal3D } from '@/components/motion/Reveal3D'
import { Tilt3DCard } from '@/components/motion/Tilt3DCard'

export function ProjectDetailPage() {
  const { slug } = useParams()
  const project = getProjectBySlug(slug)

  useEffect(() => {
    if (project) {
      document.title = `${project.title} — ${PROFILE.name}`
    } else {
      document.title = `Project Not Found — ${PROFILE.name}`
    }
  }, [project])

  if (!project) {
    return (
      <section className="site-frame py-20 sm:py-28">
        <div className="max-w-xl space-y-6 rounded-lg border border-rule bg-panel p-8">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-signal">
            404 // Route Not Found
          </p>
          <h1 className="font-display-editorial text-3xl font-bold uppercase text-ink sm:text-4xl">
            Project Case Study Not Found
          </h1>
          <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
            The requested project route does not match one of the featured case studies.
          </p>
          <Button
            asChild
            variant="outline"
            className="border-rule bg-canvas font-mono text-xs uppercase tracking-[0.12em] text-ink hover:border-signal/60"
          >
            <Link to="/#work">
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to selected work
            </Link>
          </Button>
        </div>
      </section>
    )
  }

  const { previous, next } = getAdjacentProjects(project.slug)
  const caseStudyBlocks = [
    {
      number: '01',
      heading: 'Problem & Intended Users',
      body: project.problem,
    },
    {
      number: '02',
      heading: 'Role & Personal Contribution',
      body: project.contribution,
    },
    {
      number: '03',
      heading: 'Technical Approach & Decisions',
      body: project.technicalApproach,
    },
    {
      number: '04',
      heading: 'Outcome & Current Status',
      body: project.outcome,
    },
  ]

  return (
    <article className="border-b border-rule py-12 sm:py-16 lg:py-20">
      <div className="site-frame space-y-10">
        <div>
          <Link
            to="/#work"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-ink-muted transition-colors hover:text-signal"
          >
            <ArrowLeft className="size-3.5 text-signal" aria-hidden="true" />
            <span>Back to selected work</span>
          </Link>
        </div>

        <header className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-signal">
              Case Study // {project.index}
            </span>
            <Badge
              variant="outline"
              className="border-rule bg-panel font-mono text-[11px] uppercase tracking-[0.1em] text-ink-muted"
            >
              {project.status}
            </Badge>
          </div>

          <h1 className="font-display-editorial text-3xl font-bold uppercase text-ink sm:text-5xl lg:text-[3.75rem]">
            {project.title}
          </h1>

          <p className="max-w-3xl text-base leading-relaxed text-ink-muted sm:text-lg">
            {project.summary}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-6 pt-2">
            <ul className="flex flex-wrap gap-2" aria-label="Technologies used">
              {project.technologies.map((tech) => (
                <li key={tech}>
                  <Badge
                    variant="secondary"
                    className="rounded-sm border border-rule bg-panel px-2.5 py-1 font-mono text-xs font-normal text-ink"
                  >
                    {tech}
                  </Badge>
                </li>
              ))}
            </ul>

            {project.demoUrl || project.repoUrl ? (
              <div className="flex flex-wrap items-center gap-3">
                {project.demoUrl && (
                  <Button
                    asChild
                    className="bg-signal font-mono text-xs uppercase tracking-[0.12em] text-signal-ink hover:bg-signal/90"
                  >
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor-label="LIVE DEMO"
                    >
                      Live demo
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  </Button>
                )}
                {project.repoUrl && (
                  <Button
                    asChild
                    variant="outline"
                    className="border-rule bg-panel/85 font-mono text-xs uppercase tracking-[0.12em] text-ink backdrop-blur-sm hover:border-signal/60"
                  >
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor-label="GITHUB"
                    >
                      View repository
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  </Button>
                )}
              </div>
            ) : (
              <p className="font-mono text-xs text-ink-muted">
                Live demo and repository links will be added once confirmed.
              </p>
            )}
          </div>
        </header>

        <Reveal3D direction="depth">
          <Tilt3DCard maxTilt={5}>
            <div className="overflow-hidden rounded-lg border border-rule bg-panel/85 backdrop-blur-sm">
              <ProjectCover project={project} className="aspect-[16/8.2]" />
            </div>
          </Tilt3DCard>
        </Reveal3D>

        <Separator className="bg-rule" />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {caseStudyBlocks.map((block, idx) => (
            <Reveal3D
              key={block.number}
              delay={idx * 75}
              direction={idx % 2 === 0 ? 'left' : 'right'}
              className="h-full"
            >
              <section className="flex h-full flex-col gap-3 rounded-lg border border-rule bg-panel/85 p-6 backdrop-blur-sm">
                <span className="font-mono text-xs uppercase tracking-[0.14em] text-signal">
                  {block.number} // {block.heading}
                </span>
                <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                  {block.body}
                </p>
              </section>
            </Reveal3D>
          ))}
        </div>

        <Separator className="bg-rule" />

        <nav
          aria-label="Adjacent project navigation"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          {previous ? (
            <Reveal3D direction="left">
              <Tilt3DCard maxTilt={5}>
                <Link
                  to={`/projects/${previous.slug}`}
                  data-cursor-label="PREV"
                  className="group flex flex-col gap-1.5 rounded-lg border border-rule bg-panel/85 p-5 backdrop-blur-sm transition-colors hover:border-signal/60 hover:bg-panel-hover"
                >
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted group-hover:text-signal">
                    <ArrowLeft className="size-3.5" aria-hidden="true" />
                    Previous case study
                  </span>
                  <span className="font-display-editorial text-xl font-bold uppercase text-ink sm:text-2xl">
                    {previous.title}
                  </span>
                </Link>
              </Tilt3DCard>
            </Reveal3D>
          ) : (
            <div />
          )}

          {next && (
            <Reveal3D direction="right" delay={70}>
              <Tilt3DCard maxTilt={5}>
                <Link
                  to={`/projects/${next.slug}`}
                  data-cursor-label="NEXT"
                  className="group flex flex-col items-start gap-1.5 rounded-lg border border-rule bg-panel/85 p-5 text-left backdrop-blur-sm transition-colors hover:border-signal/60 hover:bg-panel-hover sm:items-end sm:text-right"
                >
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted group-hover:text-signal">
                    Next case study
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </span>
                  <span className="font-display-editorial text-xl font-bold uppercase text-ink sm:text-2xl">
                    {next.title}
                  </span>
                </Link>
              </Tilt3DCard>
            </Reveal3D>
          )}
        </nav>
      </div>
    </article>
  )
}
