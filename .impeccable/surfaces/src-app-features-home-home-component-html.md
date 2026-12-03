---
version: 1
slug: "src-app-features-home-home-component-html"
primary_target: "src/app/features/home/home.component.html"
related_targets: ["src/app/features/projects/projects.component.html","src/app/features/project-detail/project-detail.component.html","src/app/features/about/about.component.html","src/app/features/articles/articles.component.html","src/app/features/contact/contact.component.html","src/app/shared/ui/header/header.component.html","src/app/shared/ui/footer/footer.component.html"]
---

# Surface Brief: Portfolio Public Experience

- **Scope:** Full public portfolio (`portfolio-app`: Shell + 3D Storm-4 Console Menu Rail, Home Story & Cinema Stage, Projects Stage Select & Backdrop, Project Detail Cinema Carousel, About, Publications, Contact)
- **Visitor mode:** Experience
- **Audience & job:** Engineering managers, tech leads, and technical recruiters evaluating Alex Abena for a 6-month end-of-studies internship in full-stack & agentic AI starting January 2027, plus technical peers exploring shipped projects and CERC 2026 papers.
- **Constraints:** Angular 22 SSR, plain CSS using design tokens in `src/styles.css`, Light & Dark mode, bilingual EN/FR (`i18n` / `$localize`), Vitest specs passing, strict Lighthouse CI budgets (FCP < 1.8s, LCP < 2.5s, CLS < 0.1, TBT < 200ms).

## Direction contract

THESIS: A geometric AAA console menu experience (*Naruto Ultimate Ninja Storm 4* 3D slot-machine left rail and stepped background choreography translated into demure, high-craft cobalt-royal-sky-gold geometry) that turns portfolio browsing into intentional stage selection, refusing generic SaaS bento cards and endless scrolling text walls.

OWN-WORLD: Porcelain (`#ffffff` / `#f8fafc`) and nocturnal ink (`#0f172a` / `#020617`) grounds layered softly over the living geometric SVG background, framed by translucent chamfered (`clip-path`) panels and a fixed 300px 3D parallelogram menu wheel accented by cobalt (`#3572ef`), royal (`#123374` / `#244ea3`), sky (`#a7e6ff`), and gold (`#ffd70d`) lock-on diamonds, set in Product Sans with tabular numerals.

STORY: Visitors immediately feel they entered an intentional console menu, glide between sections via the endless 3D rail (scroll/wheel/arrow keys) while watching the unmodified full-screen geometric SVG background step smoothly on every navigation or scroll gesture, read Alex's four-act arc (Yaoundé → Ensimag → TWMicronics → CERC 2026) one calm beat at a time, and experience his project screenshots inside wide chamfered cinema apertures and atmospheric hover backdrops.

FIRST VIEWPORT: Fixed 300px Storm-4 3D slot-machine parallelogram rail on the left (desktop) paired with the unmodified animated geometric SVG background contained across the canvas; main stage leads cleanly with Alex's geometric-framed portrait, bold "Hi, I'm Alex." display heading, concise thesis, emerald diamond availability indicator, and angled parallelogram CTA blades (`See my projects`, `About me`, `Contact me`).

FORM: seed: none (pinned) — user explicitly pinned the Storm-4 / PS5 / Persona 6 console menu direction ("It should feel like navigating a video game! Like the menu, and stuff like naruto ninja storm 4 but with my design tokens!") and later updated `PRODUCT.md` directly to keep `Ilustration-1-animated.svg` unmodified as a fixed, full-screen stepped background paired with the 3D endless reel rail and game-marketplace projects backdrop.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
