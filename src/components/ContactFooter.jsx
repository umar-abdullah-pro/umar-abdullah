import { ArrowUpRight } from 'lucide-react'
import { PROFILE, SOCIAL_LINKS } from '@/data/portfolio'
import { Button } from '@/components/ui/button'
import { SocialIcon } from '@/components/SocialIcons'
import { Reveal3D } from '@/components/motion/Reveal3D'

export function ContactFooter() {
  const currentYear = new Date().getFullYear()

  return (
    <footer id="contact" aria-labelledby="contact-heading" className="py-16 sm:py-24">
      <div className="site-frame space-y-12">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <Reveal3D direction="left" className="space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-signal">
              05 // Contact
            </p>
            <h2
              id="contact-heading"
              className="font-display-editorial text-3xl font-bold uppercase text-ink sm:text-4xl lg:text-5xl"
            >
              Let&apos;s Discuss Roles or Products
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-ink-muted">
              {PROFILE.availability}. Reach out directly by email or connect through GitHub and LinkedIn.
            </p>
            <div className="pt-1">
              <Button
                asChild
                size="lg"
                className="bg-signal font-mono text-xs uppercase tracking-[0.12em] text-signal-ink hover:bg-signal/90"
              >
                <a href={`mailto:${PROFILE.email}`} data-cursor-label="EMAIL">
                  Email {PROFILE.email}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </a>
              </Button>
            </div>
          </Reveal3D>

          <Reveal3D direction="right" delay={100} className="flex flex-col gap-3">
            {SOCIAL_LINKS.map((link) => {
              const isExternal = link.kind !== 'email'
              return (
                <a
                  key={link.kind}
                  href={link.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  data-cursor-label={link.label.toUpperCase()}
                  className="group flex items-center justify-between gap-4 rounded-lg border border-rule bg-panel/85 px-4 py-3.5 backdrop-blur-sm transition-colors hover:border-signal/60 hover:bg-panel-hover"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-rule bg-canvas text-signal">
                      <SocialIcon kind={link.kind} />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-xs uppercase tracking-[0.12em] text-ink">
                        {link.label}
                      </p>
                      <p className="truncate text-sm text-ink-muted">{link.handle}</p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="size-4 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-signal"
                    aria-hidden="true"
                  />
                </a>
              )
            })}
          </Reveal3D>
        </div>

        <div className="flex flex-col justify-between gap-3 border-t border-rule pt-8 font-mono text-xs uppercase tracking-[0.12em] text-ink-muted sm:flex-row sm:items-center">
          <span>
            {PROFILE.name} — {PROFILE.role}
          </span>
          <span>&copy; {currentYear}</span>
        </div>
      </div>
    </footer>
  )
}
