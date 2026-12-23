import { describe, expect, it } from 'vitest'
import {
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  SOCIAL_LINKS,
  getAdjacentProjects,
  getProjectBySlug,
} from '@/data/portfolio'

describe('portfolio data invariants', () => {
  it('matches confirmed owner profile and omits pending fields', () => {
    expect(PROFILE.name).toBe('Mohd Umar Abdullah')
    expect(PROFILE.role).toBe('AI and Full Stack Developer')
    expect(PROFILE.email).toBe('umar.abdullah.exe@gmail.com')
    expect(PROFILE.githubUrl).toBe('https://github.com/umar-abdullah-pro')
    expect(PROFILE.linkedinUrl).toBe(
      'https://www.linkedin.com/in/mohd-umar-abdullah-a9ab22339/',
    )
    expect(PROFILE.resumeUrl).toBeNull()
    expect(PROFILE.location).toBeNull()
  })

  it('defines the 3 confirmed featured projects with unique slugs and real repositories', () => {
    expect(PROJECTS).toHaveLength(3)
    expect(PROJECTS.map((project) => project.slug)).toEqual([
      'bloodconnect',
      'derma-ai',
      'learnly',
    ])
    for (const project of PROJECTS) {
      expect(project.isPlaceholder).toBe(false)
      expect(project.repoUrl).toMatch(/^https:\/\/github\.com\/umar-abdullah-pro\//)
      expect(project.demoUrl).toMatch(/^https:\/\//)
      expect(project.imageUrl).toBeTruthy()
      expect(project.imageAlt).toBeTruthy()
    }
  })

  it('resolves project lookup and circular adjacency cleanly', () => {
    expect(getProjectBySlug('bloodconnect')?.index).toBe('01')
    expect(getProjectBySlug('derma-ai')?.index).toBe('02')
    expect(getProjectBySlug('learnly')?.index).toBe('03')
    expect(getProjectBySlug('missing-slug')).toBeUndefined()
    expect(getProjectBySlug(undefined)).toBeUndefined()

    const middle = getAdjacentProjects('derma-ai')
    expect(middle.previous?.slug).toBe('bloodconnect')
    expect(middle.next?.slug).toBe('learnly')

    const first = getAdjacentProjects('bloodconnect')
    expect(first.previous?.slug).toBe('learnly')
    expect(first.next?.slug).toBe('derma-ai')

    const missing = getAdjacentProjects('non-existent')
    expect(missing.previous).toBeUndefined()
    expect(missing.next).toBeUndefined()
  })

  it('includes confirmed skill groups and social links without proficiency scores', () => {
    expect(SKILL_GROUPS).toHaveLength(6)
    const flatSkills = SKILL_GROUPS.flatMap((group) => group.items)
    expect(flatSkills).toContain('LLMs')
    expect(flatSkills).toContain('RAG')
    expect(flatSkills).toContain('AI Agents')
    expect(flatSkills).toContain('MongoDB')
    expect(flatSkills).toContain('Express.js')
    expect(flatSkills).toContain('React')
    expect(flatSkills).toContain('Node.js')
    expect(flatSkills).toContain('FastAPI')
    expect(flatSkills.some((item) => item.includes('%'))).toBe(false)

    expect(SOCIAL_LINKS).toHaveLength(3)
  })
})
