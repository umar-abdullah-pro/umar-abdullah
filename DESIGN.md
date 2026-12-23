# Design Specification: Mohd Umar Abdullah Portfolio

**Status:** Draft design direction  
**Related document:** [PRD.md](./PRD.md)  
**Product:** Personal portfolio for an AI and Full Stack Developer

## 1. Design intent

Build a confident, modern portfolio that feels like the reference video: a striking developer introduction, a clear featured-project grid, and a personal section. Add a distinctive 3D centerpiece to the hero so the site has depth and a memorable AI/engineering identity.

The 3D should support the content. It should not turn the page into a game, block reading, or become the only way to understand the site. The page remains a normal, navigable portfolio if 3D is unavailable or motion is reduced.

### Design principles

1. **Lead with identity and work.** Visitors should understand the owner's focus and find the projects quickly.
2. **Use 3D with restraint.** One carefully art-directed hero scene creates the signature moment; the rest of the site stays calm and readable.
3. **Show real proof.** Project content, outcomes, and links must be supplied or confirmed by the owner.
4. **Keep the interface direct.** Strong type, generous spacing, simple navigation, clear links.
5. **Design for a range of devices.** The experience must remain useful on mobile, with keyboard navigation, and with reduced motion.

## 2. Visual concept

### Direction: “Signal in the dark”

A deep graphite canvas, warm off-white typography, and a sharp acid-green signal color. The hero pairs oversized editorial type with an abstract 3D object inspired by connected systems: a dark glass or ceramic core surrounded by a few thin orbital paths and small green signal nodes. It should feel precise and crafted, not like a generic AI particle wallpaper.

The featured-project section returns to a flatter, more editorial layout so screenshots, summaries, and links stay easy to compare. The About section can use a more personal detail such as an owner-approved portrait or a simple graphic motif once suitable media is provided.

### Palette

Use these as initial design tokens; refine them against actual browser contrast and rendered typography during implementation.

| Token | Initial value | Use |
| --- | --- | --- |
| `--color-bg` | `#0B0D0C` | Main page background |
| `--color-surface` | `#151916` | Cards and raised panels |
| `--color-surface-2` | `#1D231F` | Hovered or alternate surfaces |
| `--color-text` | `#F4F5F0` | Main text |
| `--color-muted` | `#A5ADA6` | Supporting text and metadata |
| `--color-line` | `#303832` | Borders, dividers, grid lines |
| `--color-accent` | `#C6FF4D` | Primary accent, focus, selected states |
| `--color-accent-ink` | `#10140A` | Text on accent backgrounds |

Use the accent for calls to action, small 3D highlights, active navigation, and focus rings. Do not use it for long body text on dark surfaces. Avoid gradients except for subtle lighting inside the 3D scene.

### Typography

- **Display:** a bold condensed grotesk or similarly compact sans-serif for the hero and section headings. Suggested direction: `Barlow Condensed`, `Oswald`, or a locally available equivalent.
- **Body and interface:** a neutral sans-serif such as `Inter`, `Manrope`, or system sans-serif.
- **Technical labels:** use a restrained monospace face such as `IBM Plex Mono` or system monospace for project metadata, section numbers, and small labels.
- Use large, tightly tracked display type. Keep body copy at comfortable line lengths and sizes; do not use condensed type for long paragraphs.
- Load only the font weights used. Include a system fallback to keep text stable while fonts load.

## 3. Layout and information hierarchy

### Global frame

- Use a centered content frame, approximately `min(100% - 2rem, 76rem)` wide on desktop.
- Use consistent side gutters and generous vertical section spacing.
- Keep the background dark throughout, with subtle surface changes between sections instead of large color blocks.
- Use thin rules, section numbers, small uppercase labels, and consistent alignment to make the page feel deliberate.
- Navigation stays simple and visible. On desktop, show section links and a contact action. On mobile, use a compact accessible menu or short anchor row.

### Landing page

Follow the video's intro → featured work → personal section progression.

#### A. Header

- Wordmark: `Mohd Umar Abdullah`.
- Navigation: `Work`, `About`, `Skills`, `Contact`.
- Optional résumé action appears only after a résumé is supplied.
- Keep the header compact, with a quiet bottom rule or subtle translucent surface.
- Active/hover link states use the green accent and remain clear without color alone.

#### B. Hero

- Main statement identifies Mohd Umar Abdullah and the role **AI and Full Stack Developer**.
- Use a concise approved positioning statement. Current draft in the PRD: “AI and Full Stack Developer building intelligent agents, RAG pipelines, and modern web applications from end to end.”
- Include a visible availability label: **Open to AI & Full Stack Developer roles and client work**.
- Primary actions: `Explore projects` and `Get in touch`.
- Place the 3D scene beside or behind the hero copy on wide screens. Protect the headline with a solid or softly shaded readable area.
- On smaller screens, put the copy first and the scene below or behind at reduced scale.
- Add a small scroll cue only if it does not compete with the calls to action.

#### C. Featured projects

- Section heading: `Selected work` or `Featured projects`.
- Show exactly three project cards, each opening its own project detail route.
- Cards use an image or project-specific visual when supplied. If a project has no image, use a designed typographic cover with project title and category instead of unrelated stock imagery.
- Card hierarchy: index/year (if supplied), title, short outcome-focused summary, 2–4 relevant technologies, and `View case study` link.
- Add a separate demo or repository link only when available and public.
- Use a consistent grid on desktop; stack cards vertically on narrow screens. Cards may alternate image placement only if this improves the set's rhythm without changing how users scan it.

#### D. About

- Use the approved bio from the PRD, adjusted after copy approval.
- Support the text with a portrait only if Mohd supplies or approves one. No generated or stock portrait should imply it is him.
- Keep location, experience, and education out of the design for v1, as specified in the PRD.
- A small abstract line graphic or 3D still can connect the section to the hero without adding a second large scene.

#### E. Skills

Show grouped text labels, not percentage bars or a wall of logos:

- **AI & ML:** LLMs, RAG, AI Agents
- **Frontend:** React, Vite, Tailwind CSS
- **Backend & APIs:** Python, FastAPI, Node.js, Express.js
- **Databases:** MongoDB, PostgreSQL
- **Tooling & Deployment:** Docker, Git, Vercel
- **Languages:** Python, TypeScript, JavaScript

Use small labels or compact rows. Keep each technology consistent with actual project experience and the owner's approved content.

#### F. Contact and footer

- Include `umar.abdullah.exe@gmail.com`, the supplied GitHub profile, and the supplied LinkedIn profile.
- Use clear text labels alongside icons so destinations are not icon-only.
- Include a direct `mailto:` action and concise invitation to discuss roles or projects.
- Omit the résumé link until the résumé is supplied.
- Footer includes name, role, and copyright year. Avoid location data.

### Project detail pages

All three routes share one template and visual system. Each page includes:

1. Project title, concise summary, status or year when known, and technologies.
2. Project media or a designed cover.
3. Problem and intended users.
4. Mohd's individual role and contribution.
5. Technical approach and important decisions or challenges.
6. Result or current status, stated accurately.
7. Live demo and repository links when available.
8. Clear previous/next project and return-to-work links.

Do not fill missing project content with invented metrics, testimonials, clients, or claims.

## 4. 3D art direction and behavior

### Primary scene

- One hero scene: a sculptural, abstract “intelligence core” or connected system object, not a literal brain, robot, or stock neural-network illustration.
- Form: a central dark translucent or satin object with a few orbital arcs and sparse accent nodes. Combine smooth geometry with precise wire or line details.
- Lighting: soft neutral key light, faint green rim light, controlled highlights, no bloom-heavy haze.
- Background: transparent canvas over the page background, optionally with a very faint static grid or atmospheric gradient.
- Composition: asymmetrical and spacious, leaving a protected text area. The hero headline stays the strongest visual element.
- No text, labels, or essential information inside the 3D canvas.

### Motion and interaction

- Use gentle idle movement: slow rotation, slight orbit drift, or subtle light movement.
- Pointer interaction may add a small parallax response on desktop; it must not follow the pointer aggressively or trap scrolling.
- Do not require dragging or orbit controls to understand the scene.
- Avoid scroll-jacking, rapid rotation, camera rushes, flashing, or strong parallax.
- A project card can use a small tilt or depth change on hover, but it should remain a normal link and work without hover.
- Section reveals should be modest opacity/position transitions and should have a reduced-motion alternative.

### 3D fallback states

- **WebGL unavailable or initialization failure:** show a static, locally available image of the same scene or a CSS illustration with similar silhouette and colors. Text and links remain unaffected.
- **Reduced motion enabled:** show the scene still or use only a static composition; disable idle rotation and pointer parallax.
- **Small/mobile device or low performance:** use a lower-detail static composition or simplified geometry, reduce pixel ratio and lights, and do not load unnecessary post-processing.
- **Scene still loading:** reserve the intended space and show a restrained static placeholder so the layout does not jump. Keep hero text immediately available.

The proposed React-compatible 3D direction is Three.js with React Three Fiber. Confirm package compatibility with the selected React version during implementation. Prefer a render-on-demand or otherwise low-cost scene when continuous animation is not needed, and scale scene detail to device capability. The live Three.js and React Three Fiber documentation describes WebGL capability detection, reduced rendering work, and performance scaling.[^1][^2][^3]

## 5. Responsive behavior

### Wide desktop

- Use a two-column hero: copy and actions in one area, 3D artwork in the other.
- Display three project cards in a deliberate grid with generous gutters.
- Use the full display typography scale and subtle project-card depth.

### Tablet

- Keep the split hero when there is room; otherwise reduce artwork scale and simplify background detail.
- Use two project columns where card copy remains readable.
- Keep section spacing consistent but tighter than desktop.

### Mobile

- Stack hero text, actions, and scene; text comes first.
- Use a smaller, static or simplified 3D scene with low detail.
- Stack project cards in one column with touch-friendly links and controls.
- Use a compact menu that exposes expanded/collapsed state and can be operated by keyboard.
- Avoid fixed elements that cover content or compete with the hero.
- No horizontal overflow; project and hero media scale within the viewport.

## 6. Accessibility and comfort

- Maintain readable contrast for body text, muted labels, borders, buttons, and focus states.
- Never rely on green alone to communicate success, active state, or link purpose.
- All navigation and actions use semantic links or buttons with visible keyboard focus.
- Provide a skip-to-content link.
- Keep meaningful information in HTML rather than inside WebGL.
- Give project images descriptive alternative text; mark decorative 3D canvases and flourishes as decorative for assistive technology.
- Respect `prefers-reduced-motion` and provide a static 3D presentation when it is enabled.
- Keep motion optional and nonessential. W3C guidance identifies ways to disable nonessential interaction animation and explains the reduced-motion approach.[^4]

## 7. Performance and implementation guardrails

- Keep the React + Vite + Tailwind CSS foundation stated in the PRD.
- Add the 3D renderer as a progressive enhancement. The site content, routes, navigation, and calls to action must render independently of the canvas.
- Load the scene lazily near the hero and provide a stable fallback.
- Keep geometry, material count, lights, and texture sizes modest. Avoid heavy post-processing unless there is clear value and it works on target devices.
- Prefer optimized local assets in suitable formats and sizes. Do not load remote 3D assets at runtime unless approved.
- Avoid running an unnecessarily complex animation loop while the scene is static or outside the visible area.
- Use a clear loading state without blocking text, links, or navigation.
- Recheck 3D behavior on desktop and mobile browsers as part of implementation review.

## 8. Content and asset rules

- Use only owner-confirmed identity, biography, project content, tech labels, and outcomes.
- Use the supplied reference video for broad visual direction only; do not reuse its person's portrait, copy, handle, project imagery, or branding.
- Project media should come from the owner's actual work or be created specifically as a neutral project cover with the owner's approval.
- A project with unavailable media should still have a complete typographic card and detail-page layout.
- Do not show a résumé action until the résumé file or URL is available.

## 9. Design acceptance criteria

- The landing page follows the reference's introduction → featured grid → personal content flow.
- The hero visibly communicates Mohd's role and availability and offers work/contact actions.
- A recognizable 3D hero moment appears on capable devices, with an intentional static or simplified fallback.
- Project work remains the next major focus after the hero and all three cards lead to dedicated detail pages.
- The 3D scene never obscures text or contains essential site information.
- Mobile, keyboard, and reduced-motion use cases remain understandable and usable.
- All displayed project facts and profile claims have been confirmed by the owner.

## 10. Pending design inputs

- Three featured project names, copy, facts, links, and media.
- Final approval or revision of the bio and positioning statement in `PRD.md`.
- Résumé file or public URL, if the résumé action should be shown.
- Owner-approved portrait, if one will be used.
- Whether the 3D hero should respond to pointer movement or stay ambient and noninteractive. Default: subtle pointer response on desktop, static on reduced-motion/mobile fallback.

## References

[^1]: [React Three Fiber introduction](https://r3f.docs.pmnd.rs/getting-started/introduction) — React renderer for Three.js and version pairing notes.
[^2]: [React Three Fiber performance scaling](https://r3f.docs.pmnd.rs/advanced/scaling-performance) — on-demand rendering and performance scaling guidance.
[^3]: [Three.js WebGL capability helper](https://threejs.org/docs/pages/WebGL.html) — check WebGL 2 support and provide a useful fallback.
[^4]: [W3C: Animation from Interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html) — support user preferences and remove or disable unnecessary motion.
