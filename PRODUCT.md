# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** Engineering managers, tech leads, CTOs, and technical recruiters evaluating Alex Nelson Ryan Abena for a 6-month end-of-studies internship in full-stack software engineering and agentic AI starting January 2027. They scan quickly, care about real engineering depth and shipped systems, and judge craft immediately on sight.
- **Secondary:** Technical peers, collaborators, and researchers exploring Alex's projects, publications, and developer tools.

## Product Purpose

Tell Alex Abena's engineering story and present his shipped projects (especially their screenshots and visual artifacts) in a compelling, low-clutter, high-craft web experience that makes visitors feel every detail is intentional — converting evaluation into internship conversations, CV downloads, and direct contact.

## Positioning

Alex bridges rigorous systems/backend engineering and applied agentic AI with rare execution range: top of his class for four years at Saint Jean Ingénieur (Yaoundé), exchange student at Grenoble INP – Ensimag, intern who architected and rebuilt a multi-tenant ERP (Go/Gin, Nuxt, PostgreSQL) with a custom durable RAG + agent runtime at TWMicronics, and co-author of three CERC 2026 research papers on speech translation and recognition for low-resource African languages.

## Operating Context

- Evaluated on desktop and mobile browsers in both light and dark OS/user themes, in English (`/`) and French (`/fr/`).
- Connected to a live Go/Gin JSON API (`/portfolio/v1`) serving projects, Cloudinary-hosted project screenshots, feedback/ratings/comments, contact submissions, auth/profile, and an SSE-streaming AI portfolio assistant (`app-mascot` / `app-chat-pane`).
- Prerendered/SSR Angular 22 application (`@angular/ssr` + Express) with strict Lighthouse CI thresholds (FCP < 1800ms, LCP < 2500ms, CLS < 0.1, TBT < 200ms, initial bundle < 700kB warning / 1.2MB error).

## Capabilities and Constraints

- **Scope of redesign:** Full public portfolio site — Shell (Header, Footer, Breadcrumb, Back-to-top), Home story, Projects catalog, Project Detail gallery & immersive image viewer, About, Publications & Article Detail, Contact. Admin, Auth/Profile, Privacy, and Tools remain fully functional and intact.
- **Must preserve:**
  - Angular 22 standalone components, zoneless signals, SSR compatibility (`isPlatformBrowser` guards for DOM/window APIs), and existing Vitest suite (`bun run test:ci`).
  - Bilingual i18n (`en-US` and `fr` via `i18n` attributes, `$localize`, and `src/locale/` translation files).
  - Automatic Light and Dark mode via `[data-theme="dark"]` and CSS custom properties in `src/styles.css` (plain CSS, no Tailwind, no SCSS).
  - Existing features: CV download menu (EN/FR PDFs), AI chat mascot & pane, project search/filtering, project feedback/comments/ratings, Cloudinary responsive image URLs, SEO metadata (`SeoService`), and accessibility (keyboard navigation, `prefers-reduced-motion`, WCAG contrast).
  - Strict Lighthouse performance budgets (no heavy 3D/WebGL runtime bloat that breaks initial bundle or TBT).

## Brand Commitments

- **Identity:** Alex Nelson Ryan Abena (aka *NinjaShadowBoy*).
- **Sacred color palette (pinned by user):** Keep the existing brand colors — cobalt/royal blue (`#3572ef`, `#2f66d6`, `#244ea3`, `#1e428a`, `#123374`), sky blue (`#a7e6ff`), bright gold (`#ffd70d`), with secondary violet (`#8b5cf6`) and cyan (`#06b6d4`) on light (`#ffffff` / `#f8fafc` / `#0f172a`) and dark (`#0f172a` / `#020617` / `#f1f5f9`) grounds.
- **Site illustration (pinned by user):** Use the original geometric illustration (`src/assets/images/Ilustration-1-animated.svg` — the flowing dark-blue curve, sky-blue circle, gold 5-point star, cobalt rotated square, and deep-blue triangle) unmodified as a fixed, full-screen background behind the whole site, still animated. It is presented horizontally and contained so the whole image fits the viewport. No evolutions, variants, pips, or extra copies.
- **Theme, menu feel & pacing (pinned by user):** Geometry as the unifying theme (geometric shapes everywhere, intentional and demure), low information density per viewport (never overwhelming), feeling like a AAA console menu inspired by PS5, *Naruto Shippuden: Ultimate Ninja Storm 4*, and *Persona 6*, translated through Alex's exact design tokens. The left rail is an endless vertical reel, not a wrapping wheel: tabs continue below Contact with a fresh Home and above Home with Contact, the centred tab is larger, near-touching blades never disappear, and the strip turns toward the right as it moves. Arrow keys follow the side under the pointer/focus: left navigates the reel, right navigates the page; ArrowRight hands off to the page and ArrowLeft returns to the reel. Scrolling is a gesture with isolated paths: one step per continuous left scroll moves the reel and switches the page without scrolling the window; on the right, scrolling is normal until the bottom, then a new gesture turns the page without moving the reel. Whichever side starts a wheel gesture owns it until 300ms of silence, so momentum retargeted onto the other side is ignored instead of scrolling there too. Animation starts during the gesture, never after it stops. The rail and content blend with the left pane on top, and the 180°-reversed illustration follows the longest screen axis (vertical in portrait, horizontal in landscape), staying still until a scroll or navigation step then transitioning smoothly. Browsing projects feels like a game marketplace whose backdrop changes to the current project's cover image.

## Evidence on Hand

- Real portrait photo: `src/assets/images/2223i141.jpg`
- Original animated geometric SVG (site-wide background): `src/assets/images/Ilustration-1-animated.svg`
- Local font: Product Sans (`src/assets/fonts/PRODUCTSANS-*.woff2`)
- Real EN/FR CVs: `src/assets/docs/Alex_Abena_cv-en.pdf`, `src/assets/docs/Alex_Abena_cv-fr.pdf`
- Real biographical/CV corpus: `portfolio-backend-go/knowledge/about.en.md`, `cv.en.md` (and `.fr.md`)
- Real published articles/papers manifest: `src/generated/articles-manifest.ts` and `src/content/articles/`
- Real projects and project screenshots fetched dynamically from `/portfolio/v1/projects` (Cloudinary URLs)
- Must NOT fabricate testimonials, unverified metrics, fake employers, or synthetic project claims.

## Product Principles

1. **One breath per viewport:** Present one clear narrative beat or visual artifact at a time; let negative space and paced choreography replace walls of text.
2. **Artifacts lead:** Project screenshots and shipped work are the proof; frame and reveal them immersively rather than shrinking them into generic thumbnail boxes.
3. **Intentional motion, never noise:** Every geometric transition earns its place, serves orientation or delight, respects `prefers-reduced-motion`, and stays within strict Lighthouse TBT/CLS budgets.
4. **Honest engineering depth:** Pair refined editorial restraint with immediate access to real technical evidence (architecture, live links, papers, CV, contact).

## Accessibility & Inclusion

- Keyboard navigable across all interactive galleries, drawers, modals, and filters.
- Respect `prefers-reduced-motion: reduce` across all geometric evolutions, scroll choreography, and transitions.
- Maintain readable contrast in both Light and Dark themes across all geometric surfaces.
