import { SKILL_GROUPS } from '@/data/portfolio'
import { Badge } from '@/components/ui/badge'

export function SkillsFallback({ activeCategory = 'All' }) {
  const visibleGroups =
    activeCategory === 'All'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.category === activeCategory)

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {visibleGroups.map((group) => (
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
  )
}
