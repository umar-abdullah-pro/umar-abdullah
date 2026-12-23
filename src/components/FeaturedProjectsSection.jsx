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

export function FeaturedProjectsSection() {
  return (
    <section id="work" aria-labelledby="work-heading" className="border-b border-rule py-16 sm:py-24">
      <div className="site-frame space-y-10">
        <div className="flex flex-col justify-between gap-4 border-b border-rule pb-6 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-signal">
              02 // Selected Work
            </p>
            <h2
              id="work-heading"
              className="font-display-editorial text-4xl font-bold uppercase text-ink sm:text-5xl lg:text-6xl"
            >
              Featured Projects
            </h2>
          </div>

          <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
            0{PROJECTS.length} Case Studies
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <Card
              key={project.slug}
              className="group flex h-full flex-col overflow-hidden rounded-lg border-rule bg-panel/85 py-0 backdrop-blur-sm transition-colors hover:border-signal/50 hover:bg-panel-hover/90"
            >
              <Link
                to={`/projects/${project.slug}`}
                aria-label={`Open ${project.title} case study`}
                data-cursor-label="VIEW CASE"
                className="block focus-visible:outline-none"
              >
                <ProjectCover project={project} showIndexOverlay />
              </Link>

              <CardHeader className="gap-3 px-5 pt-5 pb-0">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
                    {project.index}
                  </span>
                  <Badge
                    variant="outline"
                    className="border-rule bg-canvas/80 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-muted"
                  >
                    {project.status}
                  </Badge>
                </div>

                <CardTitle className="font-display-editorial text-2xl font-bold uppercase tracking-tight text-ink sm:text-[1.75rem]">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="underline-offset-4 hover:underline focus-visible:underline"
                  >
                    {project.title}
                  </Link>
                </CardTitle>
              </CardHeader>

              <CardContent className="flex flex-1 flex-col justify-between gap-5 px-5 pt-3 pb-0">
                <p className="text-sm leading-relaxed text-ink-muted">
                  {project.summary}
                </p>

                <div className="flex flex-wrap gap-1.5" aria-label="Technologies used">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="rounded-sm border border-rule/80 bg-canvas px-2 py-0.5 font-mono text-[11px] font-normal text-ink"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>

              <CardFooter className="mt-6 flex items-center justify-between gap-4 border-t border-rule/80 px-5 py-4">
                <Link
                  to={`/projects/${project.slug}`}
                  data-cursor-label="VIEW CASE"
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.12em] text-ink underline decoration-signal underline-offset-4 transition-colors hover:text-signal"
                >
                  <span>View case study</span>
                  <ArrowRight className="size-3.5 text-signal" aria-hidden="true" />
                </Link>

                {(project.demoUrl || project.repoUrl) && (
                  <div className="flex items-center gap-3">
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor-label="DEMO"
                        className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-ink-muted hover:text-ink"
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
                        className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-wider text-ink-muted hover:text-ink"
                      >
                        <span>Repo</span>
                        <ArrowUpRight className="size-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
