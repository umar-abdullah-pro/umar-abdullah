import { useEffect } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import AppRoutes from '@/App'

vi.mock('@/components/entrance/EntranceSceneCanvas', () => ({
  default: function MockEntranceSceneCanvas({ onReady }) {
    useEffect(() => {
      onReady?.()
    }, [onReady])
    return <div data-testid="entrance-canvas-stub" />
  },
}))

function renderAtRoute(initialRoute) {
  return render(
    <MemoryRouter initialEntries={[initialRoute]}>
      <AppRoutes />
    </MemoryRouter>,
  )
}

describe('Portfolio application', () => {
  it('renders landing flow with confirmed identity, 3 projects, skills, and contact links without resume', () => {
    renderAtRoute('/')

    // Skip link & main landmark
    const skipLink = screen.getByRole('link', { name: /skip to content/i })
    expect(skipLink).toHaveAttribute('href', '#main-content')

    // Hero identity & CTAs
    const heroHeading = screen.getByRole('heading', {
      level: 1,
      name: /mohd umar abdullah/i,
    })
    expect(heroHeading).toBeInTheDocument()
    const heroSection = heroHeading.closest('section')
    expect(
      within(heroSection).getByText(
        /open to ai & full stack developer roles and client work/i,
      ),
    ).toBeInTheDocument()
    expect(
      within(heroSection).getByRole('link', { name: /explore projects/i }),
    ).toHaveAttribute('href', '#work')
    expect(
      within(heroSection).getByRole('link', { name: /get in touch/i }),
    ).toHaveAttribute('href', '#contact')

    // Header navigation omits Resume until provided
    const headerNav = screen.getByRole('navigation', {
      name: /primary navigation/i,
    })
    expect(within(headerNav).getByRole('link', { name: 'Work' })).toBeInTheDocument()
    expect(within(headerNav).getByRole('link', { name: 'About' })).toBeInTheDocument()
    expect(within(headerNav).getByRole('link', { name: 'Skills' })).toBeInTheDocument()
    expect(within(headerNav).getByRole('link', { name: 'Contact' })).toBeInTheDocument()
    expect(
      within(headerNav).queryByRole('link', { name: /résumé|resume/i }),
    ).not.toBeInTheDocument()

    // 3 Confirmed Featured projects with screenshot covers linking to case study routes
    const caseStudyLinks = screen.getAllByRole('link', {
      name: /view case study/i,
    })
    expect(caseStudyLinks).toHaveLength(3)
    expect(caseStudyLinks[0]).toHaveAttribute('href', '/projects/bloodconnect')
    expect(caseStudyLinks[1]).toHaveAttribute('href', '/projects/derma-ai')
    expect(caseStudyLinks[2]).toHaveAttribute('href', '/projects/learnly')

    expect(
      screen.getByRole('img', { name: /bloodconnect landing page/i }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('img', { name: /derma ai workspace interface/i }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('img', { name: /learnly learning management platform/i }),
    ).toBeInTheDocument()

    // Omitted v1 sections should not appear
    expect(
      screen.queryByRole('heading', { name: /experience|education/i }),
    ).not.toBeInTheDocument()

    // Skills filter controls render with grouped technologies accessible
    const filterGroup = screen.getByRole('group', {
      name: /filter technologies by category/i,
    })
    expect(within(filterGroup).getByRole('button', { name: 'All' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(within(filterGroup).getByRole('button', { name: 'AI & ML' })).toBeInTheDocument()

    // Contact links include visible text labels and confirmed destinations
    const footer = screen.getByRole('contentinfo')
    const emailLinks = within(footer).getAllByRole('link', {
      name: /email umar\.abdullah\.exe@gmail\.com/i,
    })
    expect(emailLinks.length).toBeGreaterThanOrEqual(1)
    for (const emailLink of emailLinks) {
      expect(emailLink).toHaveAttribute('href', 'mailto:umar.abdullah.exe@gmail.com')
    }
    expect(
      within(footer).getByRole('link', { name: /github/i }),
    ).toHaveAttribute('href', 'https://github.com/umar-abdullah-pro')
    expect(
      within(footer).getByRole('link', { name: /linkedin/i }),
    ).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/mohd-umar-abdullah-a9ab22339/',
    )
  })

  it('navigates to individual project detail pages and renders live demo and repository links', async () => {
    const user = userEvent.setup()
    renderAtRoute('/')

    const caseStudyLinks = screen.getAllByRole('link', {
      name: /view case study/i,
    })
    await user.click(caseStudyLinks[0])

    expect(
      screen.getByRole('heading', { level: 1, name: /bloodconnect/i }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /live demo/i })).toHaveAttribute(
      'href',
      'https://bloodconnect-snowy.vercel.app',
    )
    expect(screen.getByRole('link', { name: /view repository/i })).toHaveAttribute(
      'href',
      'https://github.com/umar-abdullah-pro/bloodconnect',
    )
    expect(screen.getByText(/01 \/\/ problem & intended users/i)).toBeInTheDocument()
    expect(
      screen.getByText(/02 \/\/ role & personal contribution/i),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/03 \/\/ technical approach & decisions/i),
    ).toBeInTheDocument()
    expect(screen.getByText(/04 \/\/ outcome & current status/i)).toBeInTheDocument()

    await user.click(screen.getByRole('link', { name: /next case study/i }))
    expect(
      screen.getByRole('heading', { level: 1, name: /derma ai/i }),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /live demo/i })).toHaveAttribute(
      'href',
      'https://ai-skin-specialist-project.onrender.com',
    )
    expect(screen.getByRole('link', { name: /view repository/i })).toHaveAttribute(
      'href',
      'https://github.com/umar-abdullah-pro/ai-skin-specialist-project',
    )
  })

  it('renders a clear not-found view for unknown project slugs', () => {
    renderAtRoute('/projects/does-not-exist')

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: /project case study not found/i,
      }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('link', { name: /back to selected work/i }),
    ).toHaveAttribute('href', '/#work')
  })

  it('opens accessible mobile navigation menu and preserves reduced-motion fallback', async () => {
    const originalMatchMedia = window.matchMedia
    window.matchMedia = vi.fn().mockImplementation((query) => ({
      matches: query.includes('prefers-reduced-motion'),
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }))

    try {
      const user = userEvent.setup()
      renderAtRoute('/')

      const fallback = screen.getByTestId('hero-scene-fallback')
      expect(fallback).toHaveAttribute('data-scene-mode', 'reduced-motion')
      expect(screen.queryByText(/intelligence core|interactive 3d/i)).not.toBeInTheDocument()

      const aboutFallback = screen.getByTestId('about-scene-fallback')
      expect(aboutFallback).toHaveAttribute('data-scene-mode', 'reduced-motion')
      expect(
        screen.queryByText(/end-to-end delivery|ai \/\/ full stack/i),
      ).not.toBeInTheDocument()

      expect(screen.queryByTestId('entrance-overlay')).not.toBeInTheDocument()

      const menuButton = screen.getByRole('button', {
        name: /open navigation menu/i,
      })
      await user.click(menuButton)

      const mobileNav = screen.getByRole('navigation', {
        name: /mobile navigation/i,
      })
      expect(within(mobileNav).getByRole('link', { name: 'Work' })).toBeInTheDocument()
      expect(within(mobileNav).getByRole('link', { name: 'Contact' })).toBeInTheDocument()
      expect(document.documentElement.classList.contains('custom-cursor-active')).toBe(
        false,
      )
    } finally {
      window.matchMedia = originalMatchMedia
    }
  })

  it('activates adaptive custom cursor on fine desktop pointers and updates pill labels on hover', async () => {
    const originalMatchMedia = window.matchMedia
    window.matchMedia = vi.fn().mockImplementation((query) => ({
      matches: query.includes('pointer: fine'),
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }))

    try {
      const user = userEvent.setup()
      renderAtRoute('/')

      expect(document.documentElement.classList.contains('custom-cursor-active')).toBe(
        true,
      )

      const exploreBtn = screen.getByRole('link', { name: /explore projects/i })
      await user.hover(exploreBtn)
      expect(screen.getByText('EXPLORE')).toBeInTheDocument()
    } finally {
      document.documentElement.classList.remove('custom-cursor-active')
      window.matchMedia = originalMatchMedia
    }
  })

  it('renders entrance overlay when WebGL is available and dismisses cleanly on Skip', async () => {
    const originalMatchMedia = window.matchMedia
    window.matchMedia = vi.fn().mockImplementation((query) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }))

    vi.stubGlobal('WebGL2RenderingContext', function WebGL2RenderingContext() {})
    const getContextSpy = vi
      .spyOn(HTMLCanvasElement.prototype, 'getContext')
      .mockImplementation((type) => (type === 'webgl2' ? {} : null))

    try {
      const user = userEvent.setup()
      renderAtRoute('/')

      expect(screen.getByTestId('entrance-overlay')).toBeInTheDocument()
      expect(await screen.findByTestId('entrance-canvas-stub')).toBeInTheDocument()
      expect(screen.getByText(/initializing \/\/ 3d core/i)).toBeInTheDocument()

      await user.click(screen.getByRole('button', { name: /skip/i }))
      expect(screen.queryByTestId('entrance-overlay')).not.toBeInTheDocument()
      expect(
        screen.getByRole('heading', { level: 1, name: /mohd umar abdullah/i }),
      ).toBeInTheDocument()
    } finally {
      getContextSpy.mockRestore()
      vi.unstubAllGlobals()
      window.matchMedia = originalMatchMedia
    }
  })
})
