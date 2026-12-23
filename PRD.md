# Product Requirements Document: Personal Portfolio Website

**Status:** Confirmed for v1 — core scope, design, tech stack, bio, links, and 3 featured projects populated; résumé and optional media pending  
**Product:** Personal portfolio website  
**Owner:** Mohd Umar Abdullah

## 1. Summary

Create a personal portfolio website presenting **Mohd Umar Abdullah** as an **AI and Full Stack Developer**. The site should help hiring teams assess his work and help potential clients understand his capabilities and make contact.

The visual direction should stay close to the supplied reference video: a bold introduction, a featured grid of three projects (each linking to an individual project detail page), and a personal/skills/contact section. The site will use a dark, high-contrast visual system with oversized typography and an acid-green accent color, built with React (Vite) and Tailwind CSS and hosted on Vercel. The portfolio must present only confirmed personal information and project outcomes.

## 2. Goals

- State the owner's professional focus clearly near the top of the page.
- Make selected projects easy to scan and explore.
- Explain the owner's contribution and technical thinking for each featured project.
- Give recruiters and potential clients direct paths to review work and get in touch.
- Reflect the reference video's bold, dark, editorial layout while remaining clear and usable on mobile.

## 3. Audiences

### Primary audiences

- Recruiters and hiring teams evaluating an AI or full-stack developer.
- Potential clients looking for someone to build or improve digital products.

### Audience needs

- Quickly understand the owner's focus and strengths.
- See credible examples of shipped or completed work.
- Understand what the owner personally contributed.
- Open a project demo or source repository where available.
- Find contact details and a résumé without searching through the page.

## 4. Scope

### Included

- Responsive portfolio landing page plus **individual project detail pages**.
- Hero / introduction section with role, positioning statement, availability, and primary CTAs.
- Featured projects section showcasing **3 confirmed projects** (`BloodConnect`, `Derma AI`, `Learnly`), each linking to its own detail page.
- About section with confirmed bio and working interests.
- Skills / technology section based on the owner's confirmed stack (Python, TypeScript/JavaScript, React, Vite, Tailwind CSS, Node.js, Express.js, MongoDB, PostgreSQL, FastAPI, LLMs/RAG/AI Agents, Docker, and Git).
- Contact links (Email, GitHub, LinkedIn) and a résumé link once supplied.
- Experience and Education sections **omitted for now** until specific details are supplied by the owner.
- Technical implementation using **React (Vite) + Tailwind CSS**, deployed on **Vercel** (custom domain TBD / optional).
- Basic page metadata, client-side routing for project detail pages, and accessible interaction patterns.

### Out of scope (v1)

- Contact form or custom backend service.
- Blog, writing archive, or newsletter.
- Content management system (CMS).
- Analytics, visitor tracking, or external third-party integrations.

## 5. Information architecture

1. **Header:** `Mohd Umar Abdullah` name/wordmark, section links, and optional résumé link (once provided).
2. **Hero:** role (**AI and Full Stack Developer**), positioning statement, availability notice, and primary links to work and contact.
3. **Featured work:** grid of **3 project cards** with short descriptions, technology labels, demo/repository links where available, and links to dedicated project detail pages.
4. **Project detail pages (3):** dedicated view per featured project covering problem statement, owner's contribution, technical decisions, outcomes, tech stack, media, and external links.
5. **About:** brief background and working interests, using confirmed facts only.
6. **Skills:** a concise list grouped by category (AI & ML, Frontend, Backend & Databases, DevOps & Deployment), without proficiency percentages.
7. **Experience / education:** omitted initially; include only when confirmed entries are supplied by the owner.
8. **Contact / footer:** direct email (`umar.abdullah.exe@gmail.com`), GitHub, and LinkedIn links.

This structure follows the reference video's intro → projects → personal-section flow on the main page, extended with individual project detail pages for deeper technical context.

## 6. Content requirements

### Profile

- Display name: **Mohd Umar Abdullah**.
- Display role: **AI and Full Stack Developer**.
- Positioning statement *(drafted)*: *"AI and Full Stack Developer building intelligent agents, RAG pipelines, and modern web applications from end to end."*
- Bio *(drafted)*: *"Mohd Umar Abdullah is an AI and Full Stack Developer focused on shipping production-ready web products and applied AI systems. Working across Python, FastAPI, LLMs, RAG, AI agents, and the TypeScript/MERN ecosystem (React, Node.js, Express, MongoDB, PostgreSQL), he bridges model capabilities with clean, reliable user interfaces. Available for AI and Full Stack Developer roles and select client work."*
- Location: **Omitted** (do not publish).
- Availability: **Open to AI & Full Stack Developer roles and client work**.
- Experience & education: **Omitted until details are provided**.

### Skills

Group into clean categories without proficiency percentages:

- **Languages:** Python, TypeScript, JavaScript
- **AI & ML:** LLMs, RAG, AI Agents
- **Frontend:** React, Vite, Tailwind CSS
- **Backend & APIs:** FastAPI, Node.js, Express.js (MERN stack)
- **Databases:** MongoDB (MERN stack), PostgreSQL
- **Tooling & Deployment:** Docker, Git, Vercel

### Projects

- **Featured project count:** **3 confirmed projects** (all solo builds):
  1. **BloodConnect** (`Deployed`) — Real-time blood donor matching platform on the MERN stack using MongoDB `2dsphere`/`$geoNear` search, Geoapify geocoding, distance coarsening, and consent-based donor contact requests. Repo: <https://github.com/umar-abdullah-pro/bloodconnect>, Live demo: <https://bloodconnect-snowy.vercel.app>.
  2. **Derma AI** (`Deployed`) — Browser-based multimodal skin consultation interface built with Python, FastAPI, Google Gemini, and optional Deepgram speech synthesis, handling text, audio, image, and video inputs with request-scoped temporary media cleanup. Repo: <https://github.com/umar-abdullah-pro/ai-skin-specialist-project>, Live demo: <https://ai-skin-specialist-project.onrender.com>.
  3. **Learnly** (`Deployed`) — Three-role learning management system (student, instructor, admin) built on React 19, Express 5, MongoDB, JWT auth, and Cloudinary media uploads, with audited admin review workflows before publication. Repo: <https://github.com/umar-abdullah-pro/lms-project>, Live demo: <https://lms-project-umar-47d3.vercel.app>.

Each featured project card and its corresponding detail page includes:

- Project name and concise summary.
- Problem or user need addressed.
- Owner's role and individual contribution.
- Main technical choices or challenge.
- Outcome or current status, described accurately.
- Technology labels that reflect actual use.
- Live demo and repository links, when public and available.
- Typographic editorial covers by default, or screenshots/media when supplied by the owner.

No project names, metrics, testimonials, clients, or outcomes should be invented.

### Links

- GitHub: <https://github.com/umar-abdullah-pro>
- LinkedIn: <https://www.linkedin.com/in/mohd-umar-abdullah-a9ab22339/>
- Email: `umar.abdullah.exe@gmail.com`
- Résumé: **TBD** (to be provided later; hide/omit résumé link in UI until supplied).

## 7. Design requirements

- Stay visually close to the supplied reference video in layout and pacing.
- Use a near-black or charcoal background and off-white primary text.
- Use oversized, high-impact headings with readable body typography.
- Use **acid green** as the restrained accent color to distinguish interactive elements and small details.
- Feature the 3 projects in a compact, image-led grid when suitable project images are available.
- Use subtle transitions only where they help explain interaction or guide attention.
- Avoid decorative effects that compete with project content.
- Do not reuse the sample's identity, portrait, copy, or project assets.

## 8. Functional requirements

- Navigation links move smoothly to the relevant main-page sections and navigate cleanly to/from individual project detail pages.
- Project cards route to their dedicated detail pages, and project links open the correct live demo or GitHub repository.
- Contact links use the supplied destinations (`mailto:umar.abdullah.exe@gmail.com`, GitHub, LinkedIn).
- Résumé link (once supplied) opens or downloads the supplied résumé.
- Any mobile navigation control exposes its state and works with keyboard input.
- Links and controls have clear focus states and descriptive accessible names.

## 9. Quality requirements

- Layout adapts to phone, tablet, and desktop widths without horizontal overflow.
- Text remains readable against its background and remains usable when zoomed.
- Core navigation, project detail routes, and links work with a keyboard.
- Motion respects the user's reduced-motion preference.
- Images have suitable alternative text or are marked decorative where appropriate.
- The site runs as a client-side React (Vite) + Tailwind CSS application hosted on Vercel without requiring a custom backend.
- Page title and meta description identify **Mohd Umar Abdullah** and his focus as an **AI and Full Stack Developer**.

## 10. Success criteria

- A visitor can identify Mohd Umar Abdullah's role, positioning, and availability from the opening section.
- A visitor can reach featured projects, About, Skills, and Contact from the page navigation, and inspect individual project detail pages.
- Each of the 3 featured projects provides enough context on its card and detail page to understand its purpose and the owner's contribution.
- Recruiters can review the confirmed tech stack, GitHub, LinkedIn, and résumé (once supplied).
- Potential clients can understand the owner's work and reach out via `umar.abdullah.exe@gmail.com` or LinkedIn.
- The page remains usable at mobile and desktop sizes and with keyboard navigation.

## 11. Open questions and remaining TBDs

Optional items that can be added or updated later:

1. **Résumé:** File or public URL (when ready to publish).
2. **Project Screenshots & Portrait *(optional)*:** Real app screenshots to replace the default typographic project covers, or an owner-approved portrait.
3. **Experience & Education *(optional / deferred)*:** Specific roles, organizations, or educational details if you choose to enable these sections later.
4. **Custom Domain *(optional)*:** Custom domain to connect to Vercel, if desired.
5. **Copy Approval:** Confirm or refine the drafted positioning statement and bio in Section 6.
