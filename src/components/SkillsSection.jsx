import { SKILL_GROUPS } from '@/data/portfolio'
import { Badge } from '@/components/ui/badge'

export function SkillsSection() {
  return (
    <section id="skills" aria-labelledby="skills-heading" className="border-b border-rule py-16 sm:py-24">
      <div className="site-frame space-y-10">
        <div className="flex flex-col justify-between gap-4 border-b border-rule pb-6 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-signal">
              04 // Technical Stack
            </p>
            <h2
              id="skills-heading"
              className="font-display-editorial text-3xl font-bold uppercase text-ink sm:text-4xl lg:text-5xl"
            >
              Skills & Technologies
            </h2>
          </div>

          <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
            {SKILL_GROUPS.length} Core Areas
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              className="flex flex-col gap-4 rounded-lg border border-rule bg-panel/85 p-5 backdrop-blur-sm transition-colors hover:border-signal/40"
            >
              <h3 className="border-b border-rule/80 pb-3 font-mono text-xs uppercase tracking-[0.14em] text-signal">
                {group.category}
              </h3>

              <ul className="flex flex-wrap gap-2" aria-label={`${group.category} technologies`}>
                {group.items.map((item) => (
                  <li key={item}>
                    <Badge
                      variant="outline"
                      className="rounded-sm border-rule bg-canvas px-2.5 py-1 font-mono text-xs font-normal text-ink"
                    >
                      {item}
                    </Badge>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
