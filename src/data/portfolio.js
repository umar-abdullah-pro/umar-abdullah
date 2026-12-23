import bloodconnectCover from '@/assets/projects/bloodconnect.png'
import dermaAiCover from '@/assets/projects/derma-ai.png'
import learnlyCover from '@/assets/projects/learnly.png'

export const PROFILE = {
  name: 'Mohd Umar Abdullah',
  role: 'AI and Full Stack Developer',
  availability: 'Open to AI & Full Stack Developer roles and client work',
  positioning:
    'AI and Full Stack Developer building intelligent agents, RAG pipelines, and modern web applications from end to end.',
  bio: 'I am an AI and Full Stack Developer focused on shipping production-ready web products and applied AI systems. Working across Python, FastAPI, LLMs, RAG, AI agents, and the TypeScript/MERN ecosystem (React, Node.js, Express, MongoDB, PostgreSQL), I bridge model capabilities with clean, reliable user interfaces. Available for AI and Full Stack Developer roles and select client work.',
  email: 'umar.abdullah.exe@gmail.com',
  githubUrl: 'https://github.com/umar-abdullah-pro',
  linkedinUrl: 'https://www.linkedin.com/in/mohd-umar-abdullah-a9ab22339/',
  resumeUrl: null,
  location: null,
}

export const SOCIAL_LINKS = [
  {
    label: 'Email',
    handle: PROFILE.email,
    href: `mailto:${PROFILE.email}`,
    kind: 'email',
  },
  {
    label: 'GitHub',
    handle: 'github.com/umar-abdullah-pro',
    href: PROFILE.githubUrl,
    kind: 'github',
  },
  {
    label: 'LinkedIn',
    handle: 'mohd-umar-abdullah',
    href: PROFILE.linkedinUrl,
    kind: 'linkedin',
  },
]

export const SKILL_GROUPS = [
  {
    category: 'AI & ML',
    items: ['LLMs', 'RAG', 'AI Agents'],
  },
  {
    category: 'Frontend',
    items: ['React', 'Vite', 'Tailwind CSS'],
  },
  {
    category: 'Backend & APIs',
    items: ['Python', 'FastAPI', 'Node.js', 'Express.js'],
  },
  {
    category: 'Databases',
    items: ['MongoDB', 'PostgreSQL'],
  },
  {
    category: 'Tooling & Deployment',
    items: ['Docker', 'Git', 'Vercel'],
  },
  {
    category: 'Languages',
    items: ['Python', 'TypeScript', 'JavaScript'],
  },
]

export const PROJECTS = [
  {
    slug: 'bloodconnect',
    index: '01',
    title: 'BloodConnect',
    category: 'Full Stack / Privacy-First Matching',
    status: 'Deployed',
    isPlaceholder: false,
    summary:
      'Real-time blood donor matching platform connecting patients with compatible nearby donors via geospatial search, donation-history prioritization, and consent-based contact sharing.',
    problem:
      'Patients and requesters searching for urgent blood donations often rely on fragmented manual outreach, while willing donors risk exposing exact coordinates and phone numbers publicly.',
    contribution:
      'Solo full-stack developer responsible for architecture, MongoDB geospatial schema design, Express REST APIs, session-based authentication, React/Tailwind interface, backend tests, and Vercel deployment.',
    technicalApproach:
      'Built on the MERN stack using MongoDB 2dsphere indexes and $geoNear aggregation for radius search, blood-group compatibility filtering, cooldown eligibility and priority ranking, Geoapify geocoding, 0.5 km distance coarsening to prevent trilateration, and an accept/reject contact workflow before revealing phone details.',
    outcome:
      'Deployed live on Vercel with protected session-backed REST endpoints, automated controller and security utility tests, and a consent-gated donor-recipient workflow.',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Geoapify'],
    demoUrl: 'https://bloodconnect-snowy.vercel.app',
    repoUrl: 'https://github.com/umar-abdullah-pro/bloodconnect',
    imageUrl: bloodconnectCover,
    imageAlt:
      'BloodConnect landing page featuring interactive ABO/Rh blood group compatibility selector and privacy shield preview',
  },
  {
    slug: 'derma-ai',
    index: '02',
    title: 'Derma AI',
    category: 'Applied AI / Multimodal Consultation',
    status: 'Deployed',
    isPlaceholder: false,
    summary:
      'Browser-based skin consultation interface where users describe concerns in text or add audio, photos, or video to receive brief, cautious health information with optional spoken replies.',
    problem:
      'Users looking for preliminary guidance on skin concerns need an accessible interface that combines voice, visual uploads, and text without storing sensitive media or consultation histories on a server.',
    contribution:
      'Solo AI and full-stack developer responsible for the Python FastAPI service, Google Gemini multimodal integration, Deepgram speech synthesis pipeline, browser frontend, Render deployment, and automated Python and JavaScript test suites.',
    technicalApproach:
      'Built a Python 3.12 FastAPI backend integrating Google Gemini for audio transcription and multimodal guidance (with transient 429/503 model fallback handling) and optional Deepgram text-to-speech. Enforced chunked upload limits (10 MB audio, 25 MB image, 100 MB video) using request-scoped temporary files deleted right after processing, keeping consultation history purely in the active browser session.',
    outcome:
      'Deployed live on Render with non-diagnostic health-guidance disclaimers, automatic temporary media cleanup, and automated backend and frontend tests.',
    technologies: ['Python', 'FastAPI', 'Google Gemini', 'Deepgram', 'JavaScript'],
    demoUrl: 'https://ai-skin-specialist-project.onrender.com',
    repoUrl: 'https://github.com/umar-abdullah-pro/ai-skin-specialist-project',
    imageUrl: dermaAiCover,
    imageAlt:
      'Derma AI workspace interface with multimodal text, voice recording, skin photo, and video consultation inputs',
  },
  {
    slug: 'learnly',
    index: '03',
    title: 'Learnly',
    category: 'Full Stack / Multi-Role LMS',
    status: 'Deployed',
    isPlaceholder: false,
    summary:
      'Three-role learning management system where students enroll and track lesson progress, instructors build courses, and administrators review content before publication.',
    problem:
      'Learning platforms require clear separation between student video playback and progress tracking, instructor course authoring, and administrative moderation before lessons go public.',
    contribution:
      'Solo full-stack developer across the React 19 + Tailwind CSS frontend, Express 5 + MongoDB REST backend, JWT role-based access control, Cloudinary upload pipeline, and Vercel deployment.',
    technicalApproach:
      'Engineered a role-scoped MERN architecture (student, instructor, admin) using React Router, Axios, JWT authentication, Express rate limiting on login routes, Multer + Cloudinary media uploads, and an audited course/lesson moderation pipeline (draft, pending review, changes requested, approved, published).',
    outcome:
      'Deployed live on Vercel supporting course discovery, enrollment, lesson video playback, progress tracking, and logged administrative content approvals.',
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'JWT', 'Cloudinary'],
    demoUrl: 'https://lms-project-umar-47d3.vercel.app',
    repoUrl: 'https://github.com/umar-abdullah-pro/lms-project',
    imageUrl: learnlyCover,
    imageAlt:
      'Learnly learning management platform hero showing structured self-paced courses and lesson progress dashboard',
  },
]

export function getProjectBySlug(slug) {
  if (!slug) return undefined
  return PROJECTS.find((project) => project.slug === slug)
}

export function getAdjacentProjects(slug) {
  const index = PROJECTS.findIndex((project) => project.slug === slug)
  if (index === -1) {
    return { previous: undefined, next: undefined }
  }
  const previous = index > 0 ? PROJECTS[index - 1] : PROJECTS[PROJECTS.length - 1]
  const next = index < PROJECTS.length - 1 ? PROJECTS[index + 1] : PROJECTS[0]
  return {
    previous: previous?.slug === slug ? undefined : previous,
    next: next?.slug === slug ? undefined : next,
  }
}
