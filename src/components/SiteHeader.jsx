import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu } from 'lucide-react'
import { PROFILE } from '@/data/portfolio'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'

const NAV_ITEMS = [
  { label: 'Work', to: '/#work' },
  { label: 'About', to: '/#about' },
  { label: 'Skills', to: '/#skills' },
  { label: 'Contact', to: '/#contact' },
]

export function SiteHeader({ isRevealed = true }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header
      className={[
        'sticky top-0 z-40 border-b border-rule/80 bg-canvas/88 backdrop-blur-md transition-all duration-700 ease-out',
        isRevealed ? 'translate-y-0 opacity-100' : '-translate-y-4 opacity-0',
      ].join(' ')}
    >
      <div className="site-frame flex h-16 items-center justify-between gap-4">
        <Link
          to="/"
          data-cursor-label="HOME"
          className="group inline-flex items-center gap-3 text-sm font-medium tracking-tight text-ink transition-colors hover:text-signal"
        >
          <span
            aria-hidden="true"
            className="relative inline-flex h-7 w-7 items-center justify-center rounded-xs border border-rule bg-panel font-mono text-[10px] font-semibold tracking-[0.08em] text-signal transition-colors group-hover:border-signal/70 group-hover:bg-panel-hover"
          >
            <span className="absolute -left-px -top-px h-1.5 w-1.5 border-l border-t border-signal" />
            <span className="absolute -bottom-px -right-px h-1.5 w-1.5 border-b border-r border-signal" />
            UA
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.14em] sm:text-sm">
            {PROFILE.name}
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
          <ul className="flex items-center gap-6">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="border-b border-transparent pb-0.5 font-mono text-xs uppercase tracking-[0.12em] text-ink-muted transition-colors hover:border-signal hover:text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {PROFILE.resumeUrl && (
            <Button asChild variant="outline" size="sm" className="font-mono text-xs uppercase tracking-wider">
              <a href={PROFILE.resumeUrl} target="_blank" rel="noopener noreferrer">
                Résumé
              </a>
            </Button>
          )}
        </nav>

        {/* Mobile navigation drawer */}
        <div className="md:hidden">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                aria-label="Open navigation menu"
                className="border-rule bg-panel text-ink hover:bg-panel-hover hover:text-signal"
              >
                <Menu className="size-4" aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="border-rule bg-canvas text-ink">
              <SheetHeader className="border-b border-rule pb-4">
                <SheetTitle className="font-mono text-xs uppercase tracking-[0.14em] text-signal">
                  Navigation
                </SheetTitle>
                <SheetDescription className="text-xs text-ink-muted">
                  {PROFILE.name} — {PROFILE.role}
                </SheetDescription>
              </SheetHeader>
              <nav aria-label="Mobile navigation" className="flex flex-col gap-2 px-4 py-4">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-md border border-transparent px-3 py-2.5 font-mono text-sm uppercase tracking-[0.12em] text-ink transition-colors hover:border-rule hover:bg-panel hover:text-signal"
                  >
                    {item.label}
                  </Link>
                ))}
                {PROFILE.resumeUrl && (
                  <a
                    href={PROFILE.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="mt-2 rounded-md border border-rule bg-panel px-3 py-2.5 font-mono text-sm uppercase tracking-[0.12em] text-signal hover:bg-panel-hover"
                  >
                    Résumé
                  </a>
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
