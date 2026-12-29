import { useEffect } from 'react'
import { PROFILE } from '@/data/portfolio'
import { HeroSection } from '@/components/HeroSection'
import { FeaturedProjectsSection } from '@/components/FeaturedProjectsSection'
import { AboutSection } from '@/components/AboutSection'
import { SkillsSection } from '@/components/SkillsSection'

export function HomePage({ isRevealed = true }) {
  useEffect(() => {
    document.title = `${PROFILE.name} — ${PROFILE.role}`
  }, [])

  return (
    <>
      <HeroSection isRevealed={isRevealed} />
      <FeaturedProjectsSection />
      <AboutSection />
      <SkillsSection />
    </>
  )
}
