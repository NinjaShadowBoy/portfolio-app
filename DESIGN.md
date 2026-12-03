---
name: Alex Abena Portfolio
description: Geometric AAA console menu design system in cobalt, royal blue, sky, and gold over an unmodified animated geometric canvas.
colors:
  primary-cobalt: "#3572ef"
  primary-cobalt-dark: "#60a5fa"
  blade-active-light: "#123374"
  blade-active-hover-light: "#1e428a"
  blade-active-dark: "#244ea3"
  blade-active-hover-dark: "#2f66d6"
  blade-active-text: "#ffffff"
  geo-cobalt-light: "#2f66d6"
  geo-cobalt-dark: "#60a5fa"
  geo-royal-light: "#244ea3"
  geo-royal-dark: "#3b82f6"
  geo-ink-light: "#1e428a"
  geo-ink-dark: "#93c5fd"
  geo-sky-light: "#a7e6ff"
  geo-sky-dark: "#7dd3fc"
  geo-gold: "#ffd70d"
  header-dark-start: "#1e428a"
  header-dark-end: "#0f1f4a"
  secondary-violet-light: "#8b5cf6"
  secondary-violet-dark: "#a78bfa"
  accent-cyan-light: "#06b6d4"
  accent-cyan-dark: "#22d3ee"
  success-emerald-light: "#10b981"
  success-emerald-dark: "#34d399"
  warning-amber-light: "#f59e0b"
  warning-amber-dark: "#fbbf24"
  danger-crimson-light: "#ef4444"
  danger-crimson-dark: "#f87171"
  surface-base-light: "#ffffff"
  surface-sunken-light: "#f8fafc"
  surface-hover-light: "#f1f5f9"
  surface-base-dark: "#0f172a"
  surface-raised-dark: "#1e293b"
  surface-overlay-dark: "#334155"
  surface-sunken-dark: "#020617"
  geo-panel-bg-light: "rgba(255, 255, 255, 0.82)"
  geo-panel-bg-dark: "rgba(30, 41, 59, 0.78)"
  geo-hud-border-light: "rgba(30, 66, 138, 0.16)"
  geo-hud-border-dark: "rgba(147, 197, 253, 0.18)"
  text-primary-light: "#0f172a"
  text-secondary-light: "#334155"
  text-tertiary-light: "#64748b"
  text-placeholder-light: "#64748b"
  text-primary-dark: "#f1f5f9"
  text-secondary-dark: "#cbd5e1"
  text-tertiary-dark: "#94a3b8"
  text-placeholder-dark: "#94a3b8"
  border-subtle-light: "#f1f5f9"
  border-default-light: "#e2e8f0"
  border-emphasis-light: "#cbd5e1"
  border-default-dark: "#334155"
  border-emphasis-dark: "#475569"
typography:
  display:
    fontFamily: "Product Sans, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.25rem, 1.65rem + 2.5vw, 3.75rem)"
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Product Sans, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2rem, 1.5rem + 1.8vw, 3rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Product Sans, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.7rem, 1.35rem + 1.4vw, 2.4rem)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Product Sans, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.65
    letterSpacing: "0em"
  label:
    fontFamily: "Product Sans, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "0.06em"
  mono:
    fontFamily: "ui-monospace, SFMono-Regular, SF Mono, Menlo, Consolas, Liberation Mono, monospace"
    fontSize: "0.9rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
rounded:
  none: "0px"
  xs: "4px"
  sm: "6px"
  md: "8px"
  lg: "10px"
  xl: "12px"
  full: "50%"
spacing:
  xs: "0.5rem"
  sm: "0.75rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2rem"
  2xl: "3.5rem"
  rail-width: "300px"
  blade-skew: "12px"
  chamfer-sm: "10px"
  chamfer-md: "16px"
  chamfer-lg: "24px"
components:
  nav-blade:
    backgroundColor: "{colors.geo-panel-bg-light}"
    textColor: "{colors.text-primary-light}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0.8rem 1.25rem"
  nav-blade-active:
    backgroundColor: "{colors.blade-active-light}"
    textColor: "{colors.blade-active-text}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0.8rem 1.25rem"
  nav-blade-active-dark:
    backgroundColor: "{colors.blade-active-dark}"
    textColor: "{colors.blade-active-text}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0.8rem 1.25rem"
  geo-action-primary:
    backgroundColor: "{colors.blade-active-light}"
    textColor: "{colors.blade-active-text}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0.65rem 1.45rem"
    height: "2.75rem"
  geo-action-primary-hover:
    backgroundColor: "{colors.blade-active-hover-light}"
    textColor: "{colors.blade-active-text}"
  geo-action-primary-dark:
    backgroundColor: "{colors.blade-active-dark}"
    textColor: "{colors.blade-active-text}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0.65rem 1.45rem"
    height: "2.75rem"
  geo-action-primary-hover-dark:
    backgroundColor: "{colors.blade-active-hover-dark}"
    textColor: "{colors.blade-active-text}"
  geo-action-secondary:
    backgroundColor: "{colors.geo-panel-bg-light}"
    textColor: "{colors.text-primary-light}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0.65rem 1.45rem"
    height: "2.75rem"
  geo-panel:
    backgroundColor: "{colors.geo-panel-bg-light}"
    textColor: "{colors.text-primary-light}"
    rounded: "{rounded.none}"
    padding: "1.5rem 2rem"
  geo-panel-dark:
    backgroundColor: "{colors.geo-panel-bg-dark}"
    textColor: "{colors.text-primary-dark}"
    rounded: "{rounded.none}"
    padding: "1.5rem 2rem"
  input-field:
    backgroundColor: "{colors.surface-base-light}"
    textColor: "{colors.text-primary-light}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0.8rem 0.95rem"
    height: "2.75rem"
  tech-chip:
    backgroundColor: "{colors.surface-base-light}"
    textColor: "{colors.text-secondary-light}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 0.8rem"
    height: "2.15rem"
  tech-chip-active:
    backgroundColor: "{colors.blade-active-light}"
    textColor: "{colors.blade-active-text}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 0.8rem"
    height: "2.15rem"
  story-card:
    backgroundColor: "{colors.geo-panel-bg-light}"
    textColor: "{colors.text-primary-light}"
    rounded: "{rounded.none}"
    padding: "2rem"
  roster-blade:
    backgroundColor: "{colors.geo-panel-bg-light}"
    textColor: "{colors.text-primary-light}"
    rounded: "{rounded.none}"
    padding: "0.75rem 1rem 0.75rem 0.75rem"
  roster-blade-active:
    backgroundColor: "{colors.blade-active-light}"
    textColor: "{colors.blade-active-text}"
    rounded: "{rounded.none}"
    padding: "0.75rem 1rem 0.75rem 0.75rem"
---

# Design System: Alex Abena Portfolio

## Overview

**Creative North Star: "The Geometric Console Stage"**

This portfolio treats engineering evaluation like entering an intentional AAA console menu — drawing its spatial poise from PS5, *Naruto Shippuden: Ultimate Ninja Storm 4*, and *Persona 6*, while staying demure, luminous, and unmistakably rooted in Alex Abena's cobalt, royal blue, sky, and gold geometry. Every screen carries one clear breath per viewport: an endless 3D parallelogram left rail lets visitors step calmly across sections via scroll, swipe, or arrow keys, while chamfered frosted panels reveal narrative beats and shipped project screenshots without clutter.

Behind the entire application sits Alex's original animated geometric illustration (`src/assets/images/Ilustration-1-animated.svg` — flowing dark-blue curve, sky-blue circle, gold 5-point star, cobalt rotated square, and deep-blue triangle), preserved completely unmodified as a fixed, full-screen canvas (`opacity: 0.62`). Rather than looping noisily, the SVG is paused at rest and advances smoothly in discrete `0.75s` increments over `400ms` (cubic ease-out) whenever the visitor steps the reel, scrolls a beat, or switches a Story Mode chapter. The system refuses generic SaaS bento grids, dense walls of copy, synthetic SVG variants or extra copies of the illustration, and heavy WebGL runtimes that break Lighthouse budgets.

**Key Characteristics:**
- **Console Stage Navigation:** Fixed `300px` desktop 3D slot-machine left rail of endless parallelogram blades turning toward the right, paired with pointer/focus-aware arrow keys and isolated wheel-gesture zones.
- **Unmodified Living Canvas:** `Ilustration-1-animated.svg` fixed full-screen behind translucent content (`72%` ground mix), aligned along the longest viewport axis (`270deg` landscape, `180deg` portrait) and stepped smoothly only on deliberate user gestures.
- **Chamfered & Angled Form Language:** Parallelogram action blades (`12px` skew), asymmetric chamfered HUD panels, 45°-rotated gold lock-on diamonds, and 5-point star/triangle/circle/square chapter markers derived directly from the illustration's primitives.
- **Dual-Theme Clarity:** Automatic and user-toggled Light (`:root`) and Dark (`[data-theme="dark"]` + `@media (prefers-color-scheme: dark)`) palettes with WCAG-verified ink, active blade, and placeholder contrast across both modes.
- **Artifacts First:** Wide `16:10` / `16:9` chamfered cinema viewports, diagonal `slideWipe` transitions, fullscreen lightbox with filmstrip, and a game-marketplace project catalog whose backdrop morphs to the hovered or focused project's cover.

## Colors

A disciplined geometric palette anchored in Alex's sacred cobalt and royal blues, illuminated by sky highlights and locked-on gold markers across crisp porcelain light grounds and nocturnal slate dark grounds. All tokens exist in both explicit `[data-theme="dark"]` and `@media (prefers-color-scheme: dark)` blocks so automatic OS theme switching stays synchronized.

### Primary
- **Electric Cobalt** (`--color-primary` / `--color-primary-500`, light `#3572ef`, dark `#60a5fa`): Primary interactive focus, border emphasis on hover, Story Mode progress bar fill, and light-mode link baseline (`--text-link`). Dark mode shifts to luminous sky-cobalt (`#60a5fa`) so accents lift cleanly off `#0f172a`.
- **Deep Royal Blade** (`--geo-blade-active-bg`, light `#123374`, dark `#244ea3`): Fill for active navigation blades, primary console CTA blades (`.geo-action--primary`, hero primary CTA, contact submit, paper downloads), active project roster blades, featured badges, and pressed technology chips. Always paired with crisp white ink (`--geo-blade-active-text`, `#ffffff`) for high legibility (`> 8:1` light, `> 7:1` dark).
- **Royal Blade Hover** (`--geo-blade-active-hover`, light `#1e428a`, dark `#2f66d6`): Tactile hover fill for active royal blades, lifting one luminance step without washing out white text.
- **Geometric Cobalt** (`--geo-cobalt`, light `#2f66d6`, dark `#60a5fa`): Structural micro-accents — portrait rotated diamond ring, form label diamond markers, bio term diamonds, and publication tag separators.
- **Geometric Royal** (`--geo-royal`, light `#244ea3`, dark `#3b82f6`): Secondary geometric royal step bridged between cobalt and deep ink.
- **Geometric Ink** (`--geo-ink`, light `#1e428a`, dark `#93c5fd`): Brand emblem strokes on the desktop rail and project monogram placeholders.
- **Header Gradient** (`--geo-header-bg`, light `linear-gradient(135deg, #3572ef 0%, #123374 100%)`, dark `linear-gradient(135deg, #1e428a 0%, #0f1f4a 100%)` with `--geo-header-fg: #ffffff`): Used on the mobile sticky bar and slide-in drawer; the desktop left rail intentionally drops this opaque gradient in favor of frosted glass.

### Secondary
- **Sky Highlight** (`--geo-sky`, light `#a7e6ff`, dark `#7dd3fc`): Luminous sky accent echoing the illustration's circle; used on the brand emblem triangle on dark/header surfaces and subtle HUD counter borders (`rgba(167, 230, 255, 0.25)`).
- **Lock-On Gold** (`--geo-gold`, `#ffd70d` in both light and dark): High-signal selection and landmark pigment — active 3D blade diamond pips, active roster blade pips, active Story Mode pins, section heading (`h2::before`) diamonds, portrait corner pip, active chip counts, cinema hover borders, and inset keyboard focus rings on clipped blades.

### Tertiary
- **Ambient Violet** (`--color-secondary`, light `#8b5cf6`, dark `#a78bfa`) and **Ambient Cyan** (`--color-accent`, light `#06b6d4`, dark `#22d3ee`): Preserved brand secondary pigments reserved for semantic accents and secondary gradients; kept quiet on primary portfolio surfaces so cobalt, royal, sky, and gold command the stage.
- **Semantic Status Pigments:**
  - **Success Emerald** (`--color-success`, light `#10b981`, dark `#34d399`; text `--color-success-text` `#047857` / `#6ee7b7`): Hero internship availability diamond (with `20%` halo), publication open-access flags, and copied-code confirmation.
  - **Warning Amber** (`--color-warning`, light `#f59e0b`, dark `#fbbf24`): Caution states and light-mode sun icon highlight.
  - **Danger Crimson** (`--color-danger`, light `#ef4444`, dark `#f87171`; text `--color-danger-text` `#b91c1c` / `#fca5a5`): Form validation errors and destructive actions.

### Neutral
- **Grounds & Surfaces (Light):** Base porcelain (`--surface-base`, `#ffffff`), sunken slate tint (`--surface-sunken`, `#f8fafc`), hover tint (`--surface-hover`, `#f1f5f9`), active tint (`--surface-active`, `#e2e8f0`).
- **Grounds & Surfaces (Dark):** Nocturnal ink (`--surface-base`, `#0f172a`), raised slate (`--surface-raised`, `#1e293b`), overlay slate (`--surface-overlay`, `#334155`), deep abyss (`--surface-sunken`, `#020617`).
- **Translucent Console Panels:** `--geo-panel-bg` (`rgba(255, 255, 255, 0.82)` light / `rgba(30, 41, 59, 0.78)` dark) paired with `--geo-hud-border` (`rgba(30, 66, 138, 0.16)` light / `rgba(147, 197, 253, 0.18)` dark), allowing the geometric SVG canvas to breathe gently behind cards while preserving text contrast. Main stage uses `color-mix(in srgb, var(--surface-base) 72%, transparent)`.
- **Ink Ramp (Light / Dark):** Primary ink (`--text-primary`, `#0f172a` / `#f1f5f9`), secondary prose (`--text-secondary`, `#334155` / `#cbd5e1`), tertiary metadata (`--text-tertiary`, `#64748b` / `#94a3b8`), and accessible placeholders (`--text-placeholder`, `#64748b` light yielding `>= 4.7:1` on `#ffffff` / `#94a3b8` dark yielding `>= 5.3:1` on `#1e293b`).
- **Structural Borders:** Subtle (`--border-subtle`, `#f1f5f9` / `#1e293b`), default (`--border-default`, `#e2e8f0` / `#334155`), emphasis (`--border-emphasis`, `#cbd5e1` / `#475569`), and strong (`--border-strong`, `#94a3b8` / `#64748b`). High-contrast mode (`@media (prefers-contrast: high)`) promotes `--border-default` to `--border-strong` and tertiary/quaternary text to `--text-secondary`.

### Named Rules
**The Sacred Pigment Rule.** Never introduce off-brand accent hues. Every interactive chrome surface pulls from cobalt (`#3572ef` / `#60a5fa`), royal (`#123374` / `#244ea3`), sky (`#a7e6ff` / `#7dd3fc`), and gold (`#ffd70d`) on slate-neutral grounds.

**The Deep Royal Blade Rule.** Active parallelogram blades and primary CTAs use `--geo-blade-active-bg` (`#123374` light / `#244ea3` dark) with `#ffffff` text — never bright sky or yellow fills behind white text — reserving `--geo-gold` (`#ffd70d`) exclusively for small lock-on pips, diamond markers, and inset focus rings.

**The Dark-Scale Inversion Rule.** Because the dark-mode `--color-primary-50..950` ramp inverts luminance (higher numbers are lighter), hover states on links (`--text-link-hover`) step up to lighter shades (`--color-primary-600`, `#93c5fd`) so interactive ink brightens on hover instead of sinking into `#0f172a`.

## Typography

**Display Font:** `Product Sans` (`src/assets/fonts/PRODUCTSANS-BOLD.woff2`, `font-display: swap`), falling back to `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif`.
**Body Font:** `Product Sans` (`PRODUCTSANS-REGULAR.woff2`, `ITALIC.woff2`, `BOLDITALIC.woff2`), same system sans fallback.
**Label/Mono Font:** `ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace` for inline code and Shiki syntax-highlighted blocks.

**Character:** Geometric, crisp, and approachable — Product Sans echoes the circular and triangular geometry of the site illustration, tightening sharply at display scale (`-0.03em`) while opening into calm, unhurried reading measures (`1.65`–`1.7` line-height) for biography, research abstracts, and project write-ups.

### Hierarchy
- **Display** (`700`, `clamp(2.25rem, 1.65rem + 2.5vw, 3.75rem)`, line-height `1.05`, tracking `-0.03em`): Hero greeting ("Hi, I'm Alex.") on the Home first viewport.
- **Headline** (`700`, `clamp(2rem, 1.5rem + 1.8vw, 3rem)` to `clamp(2rem, 1.5rem + 2vw, 3.1rem)`, line-height `1.1`, tracking `-0.03em`): Top-level page titles across Projects, Project Detail, About, Publications, and Contact.
- **Title** (`700`, `clamp(1.7rem, 1.35rem + 1.4vw, 2.4rem)` for major Home bands; `clamp(1.3rem, 1.1rem + 0.7vw, 1.8rem)` for chapter/panel headings; `1.2rem`–`1.3rem` for card titles, line-height `1.2`–`1.35`, tracking `-0.025em` to `-0.015em`): Section landmarks (often prefixed by a `7px`–`8px` rotated `--geo-gold` diamond) and card headers.
- **Body** (`400`, `1rem`–`1.06rem`, line-height `1.58`–`1.7`, measure `52ch`–`72ch` and `48rem` max-width on `.article-body`): Narrative prose, project descriptions, bio rows, and long-form technical articles. Mobile locks base body and form inputs to `16px` (`1rem`) to prevent iOS auto-zoom.
- **Label** (`600`–`700`, `0.75rem`–`0.9rem`, tracking `0.04em`–`0.08em`, uppercase on fact keys, group labels, featured badges, and footer section titles): Structured metadata, filter chips, counters, and console HUD labels.
- **Mono** (`400`, `0.9rem`, line-height `1.6`): Code blocks (with dual `--shiki-light` / `--shiki-dark` theming) and inline code snippets.

### Named Rules
**The Tight Display, Airy Prose Rule.** Display and page headlines tighten to `-0.03em` tracking with `1.05`–`1.1` line-height for punchy console impact; body copy stays untracked (`0em`) at `1.6`–`1.7` line-height and never exceeds `72ch` (`48rem` in articles).

**The Tabular Telemetry Rule.** Every numeric counter, date span, file size, and chip count (`story-counter`, `carousel-counter`, `story-when`, `tech-count`, `result-line`, `paper-size`) applies `.tabular` (`font-variant-numeric: tabular-nums`) so digits never jitter during chapter or slide transitions.

## Layout

The layout splits cleanly into a **two-zone desktop console** (`min-width: 1024px`) and a **single-column sticky-header shell** on tablets and phones (`max-width: 1023px`), with the unmodified `Ilustration-1-animated.svg` anchored behind everything at `z-index: -1`.

- **Desktop Console Shell (`>= 1024px`):** `:host` reserves `padding-left: var(--menu-rail-width)` (`300px`) for the fixed left rail (`position: fixed; inset: 0 auto 0 0; width: 300px; z-index: 800`). No hard divider separates rail and stage: the rail's horizontal gradient (`linear-gradient(90deg, var(--glass-bg), color-mix(in srgb, var(--glass-bg) 65%, transparent))`) blends smoothly over the page while staying above it in stacking order.
- **Stage Containers:** `.main-content` fills `min-height: 100vh` (preventing lazy-route footer CLS) over a `72%` translucent ground tint (`color-mix(in srgb, var(--surface-base) 72%, transparent)`). Direct children constrain to `max-width: 1400px` with `padding-inline: 2rem` (`0.5rem` at `<= 768px`, `0.25rem` at `<= 480px`). Feature views narrow further to match content cadence: `1120px` for Home, About, and Project Detail; `1080px` for Publications; `960px` for Contact.
- **Unmodified Full-Screen SVG Canvas:** `<object class="site-background" data="assets/images/Ilustration-1-animated.svg">` sits fixed at viewport center (`top: 50%; left: 50%; object-fit: contain; opacity: 0.62; pointer-events: none`). In landscape it sizes to `width: 100vh; height: 100vw` rotated `270deg` so the illustration runs horizontally across the wide axis; in `@media (orientation: portrait)` it flips to `width: 100vw; height: 100vh` rotated `180deg`.
- **Home Four-Act Cadence:**
  1. *Hero Stage:* `min-height: clamp(460px, 72svh, 660px)`, 2-column grid (`auto minmax(0, 1fr)`) pairing the geometric-framed portrait with display heading, thesis, emerald availability diamond, and angled CTA blades.
  2. *Story Mode Timeline:* 4-column equal tab rail above an asymmetric 2-column chapter card (`1.55fr` narrative / `0.75fr` stacked chamfered fact tiles).
  3. *Featured Projects Cinema Stage:* 2-column split (`1.5fr` wide `16:10` cinema aperture / `0.85fr` vertical roster of selectable blades), collapsing to stacked cinema + auto-fit grid at `<= 1120px`.
  4. *Geometric Arsenal:* 3-column grid of chamfered 3D orbiting ring pillars (`repeat(3, minmax(0, 1fr))`), shifting to 2 columns at `<= 1120px` and 1 column at `<= 720px`.
- **Projects Catalog & Detail:** Catalog uses an auto-fill grid (`repeat(auto-fill, minmax(min(100%, 320px), 1fr))`, `gap: 1.65rem`, `grid-auto-rows: 1fr`) beneath a chamfered command filter bar and a full-bleed atmospheric backdrop (`height: clamp(18rem, 28vw, 32rem)`) that fades to the hovered or focused project's cover image.
- **Mobile & Touch Ergonomics (`<= 1023px`, `<= 768px`, `<= 640px`):** Rail collapses into a sticky top header (`z-index: 899`) that hides on scroll down and returns on scroll up, opening a right-edge slide-in drawer (`width: min(88vw, 340px)`, `z-index: 1001`) with links and settings anchored near bottom thumb reach. Interactive controls enforce `--min-touch-target: 44px` on `<= 768px`.

### Named Rules
**The Isolated Gesture Rule.** Whichever side (left rail or right main stage) initiates a wheel gesture owns it until `300ms` (`WHEEL_LATCH_MS`) of silence: left wheel steps the endless reel one tab per continuous gesture without scrolling the window; right wheel scrolls normally until the page floor, then a fresh settled gesture turns to the next section without moving the reel. `ArrowLeft` returns focus to the reel; `ArrowRight` hands focus to `<main>`.

**The One-Breath Viewport Rule.** Never crowd a viewport with competing grids or dashboards. Each major Home section occupies its own visual breath (`padding-block: clamp(2.75rem, 5vw, 4.5rem)`), letting the stepped geometric canvas remain legible between stages.

## Elevation & Depth

Depth uses a **three-tier hybrid model**: translucent frosted panels over the fixed geometric SVG background, crisp directional ambient shadows (`--elevation-1` through `--elevation-5`) that intensify in dark mode, and true CSS 3D perspective on the console rail and arsenal rings.

- **Frosted Console Layering:** `.geo-panel`, `.project-card`, `.toolbar`, `.bio-row`, `.paper`, and `.contact-form` combine `--geo-panel-bg` (`82%` white light / `78%` `#1e293b` dark) with `backdrop-filter: blur(12px) saturate(135%)` and a `1px` `--geo-hud-border`. Mobile slide-in drawers omit `backdrop-filter` intentionally so the compositor animates `transform` cleanly at 60fps without re-rasterizing the page underneath.
- **True 3D Perspective:** The desktop `.menu-wheel` applies `perspective: var(--menu-perspective)` (`820px`) and `transform-style: preserve-3d` with `--menu-radius: 190px`, giving each `.nav-blade` an angled 3D shadow backplate (`::before` offset at `transform: translateZ(-10px) translateY(6px)` with `opacity: 0.6`). Home's Arsenal stages use `perspective: 920px` with `rotateX(-24deg) scaleZ(1.2)` orbital rings and counter-rotating billboards so tech icons always face the viewer.
- **Motion Grammar:** Geometric UI transitions share `--motion-ease-expo: cubic-bezier(0.16, 1, 0.3, 1)` across durations `--motion-duration-fast` (`150ms`, `120ms` mobile), `--motion-duration-normal` (`300ms`, `250ms` mobile), `--motion-duration-slow` (`500ms`), and `--motion-duration-slower` (`750ms`). Reel blades interpolate transform/opacity over `360ms ease-out`, cinema slides wipe diagonally over `420ms`–`460ms`, and the frozen background SVG steps `+0.75s` over `400ms` cubic ease-out (`1 - (1 - p)^3`, latched at `600ms`). Under `@media (prefers-reduced-motion: reduce)`, animations collapse to `0.01ms`, SVG steps jump immediately without tweening, drawer duration drops to `0s`, and 3D arsenal rings flatten into static flex rows.

### Shadow Vocabulary
- **Resting Panel** (`--elevation-1`: light `0 1px 2px 0 rgba(0, 0, 0, 0.03), 0 1px 3px 0 rgba(0, 0, 0, 0.02)` / dark `0 1px 2px 0 rgba(0, 0, 0, 0.4), 0 1px 3px 0 rgba(0, 0, 0, 0.3)`): Project detail panels, arsenal pillars, code blocks, and TOC cards.
- **Interactive Card & Blade** (`--elevation-2`: light `0 1px 3px 0 rgba(0, 0, 0, 0.04), 0 4px 8px 0 rgba(0, 0, 0, 0.03)` / dark `0 1px 3px 0 rgba(0, 0, 0, 0.5), 0 4px 8px 0 rgba(0, 0, 0, 0.4)`): Story cards, project cards at rest, contact form, nav blades, and header bar.
- **Hero Media & Cinema Stage** (`--elevation-3`: light `0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 10px 15px -3px rgba(0, 0, 0, 0.04)` / dark `0 4px 6px -1px rgba(0, 0, 0, 0.6), 0 10px 15px -3px rgba(0, 0, 0, 0.5)`): Hero portrait, cinema carousel viewport, featured cinema stage, and skip link.
- **Lifted Card & Drawer** (`--elevation-4`: light `0 10px 15px -3px rgba(0, 0, 0, 0.06), 0 20px 25px -5px rgba(0, 0, 0, 0.05)` / dark `0 10px 15px -3px rgba(0, 0, 0, 0.7), 0 20px 25px -5px rgba(0, 0, 0, 0.6)`): Hovered project cards (paired with `--shadow-primary`), mobile slide-in drawer, and dragged reorder tiles.
- **Cobalt Glow** (`--shadow-primary`: light `0 4px 14px 0 rgba(53, 114, 239, 0.15)` / dark `0 4px 14px 0 rgba(96, 165, 250, 0.3)`): Active nav blades, primary buttons, and hovered project cards.
- **Lightbox Stage Shadow** (`0 20px 60px rgba(0, 0, 0, 0.65)` over `rgba(2, 6, 23, 0.94)` backdrop): Fullscreen screenshot inspection.

### Named Rules
**The Frosted Aperture Rule.** Console panels sit at `78%`–`82%` opacity with `blur(12px) saturate(135%)` — translucent enough for the fixed geometric SVG shapes to register softly behind them, dense enough to keep every line of ink comfortably above WCAG AA contrast.

**The Intentional Step Rule.** Background motion belongs strictly to user agency: `Ilustration-1-animated.svg` remains paused at rest and advances smoothly only during a navigation step, chapter change, or scroll gesture — starting immediately during the gesture, never lagging after it ends.

## Shapes

Every recurring silhouette translates a primitive from `Ilustration-1-animated.svg` (flowing curve, circle, rotated square, triangle, 5-point star) into crisp, purposeful UI geometry:

- **Parallelogram Blades (`--blade-clip`):** Driven by `--blade-skew: 12px` via `polygon(var(--blade-skew) 0, 100% 0, calc(100% - var(--blade-skew)) 100%, 0 100%)` with `border-radius: 0`. Used exclusively on navigation rail blades, primary/secondary console actions (`.geo-action`, `.hero-actions a`, `.paper-download`, `.contact-form button`), and catalog scope selector blades (`.scope-btn`).
- **Asymmetric Chamfers (`--clip-chamfer-sm` / `md` / `lg`):** Cut top-right and bottom-left corners to create directional momentum without losing rectangular reading space:
  - **Small (`--clip-chamfer-sm`, `8px` corners; token `--geo-chamfer-sm: 10px`):** `polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))` — chips, search input, bio rows, social cards, fact tiles, step/cinema icon controls, theme toggle, mobile nav controls, featured badges, and roster blades.
  - **Medium (`--clip-chamfer-md`, `14px` top-right / `10px` bottom-left; token `--geo-chamfer-md: 16px`):** `polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 10px 100%, 0 calc(100% - 10px))` — `.geo-panel`, `.project-card`, `.toolbar`, `.paper`, `.panel`, and empty states.
  - **Large (`--clip-chamfer-lg`, `22px` top-right / `14px` bottom-left; token `--geo-chamfer-lg: 24px`):** `polygon(0 0, calc(100% - 22px) 0, 100% 22px, 100% 100%, 14px 100%, 0 calc(100% - 14px))` — fullscreen-enabled cinema carousel viewport (`.carousel-cinema .carousel-main`) and the Contact form container.
- **Geometric Markers & Pins:**
  - **Rotated Diamonds (`transform: rotate(45deg)`):** `4px` tag separators, `5px`–`6px` label/term diamonds, `7px`–`8px` active nav pips, section heading diamonds, carousel dots, and hero availability indicator; `12px` portrait gold pip; `34px` rotating loading diamond spinner.
  - **Chapter Shape Sequence:** Story Mode's 4 timeline pins cycle literally through the illustration's shapes — circle (`border-radius: 50%`), rotated square (`rotate(45deg) scale(0.84)`), triangle (`polygon(50% 6%, 96% 92%, 4% 92%)`), and 5-point star (`--clip-star: polygon(50% 0%, 62% 36%, 100% 36%, 69% 58%, 81% 94%, 50% 72%, 19% 94%, 31% 58%, 0% 36%, 38% 36%)`).
- **Editorial Rounded Exceptions:** Rounded radii (`4px`–`12px`) are reserved for long-form editorial prose utilities (inline code `4px`, `.tag`/`.chip` `6px`, `.meta-chip`/`.skip-link` `8px`, code blocks `10px`, `.toc`/article images `12px`) and the circular hero portrait (`50%`) framed inside an angled diamond ring.

### Named Rules
**The Chamfered Edge Rule.** Console chrome and cards use `border-radius: 0` combined with `--blade-clip` or `--clip-chamfer-sm/md/lg`. Never mix soft pill radii (`9999px`) onto console blades, HUD panels, or stage cards.

**The Inset Focus Ring Rule.** Because `clip-path` clips standard CSS `outline` rings outside the polygon boundary, all clipped interactive blades and buttons draw focus via an inset ring: `outline: none; box-shadow: inset 0 0 0 2px var(--geo-gold)` (or `3px` on hero CTAs; `inset 0 0 0 2px var(--color-primary-500)` on light-surface filter controls).

## Components

### Buttons
Sharp, forward-leaning parallelogram blades that feel mechanical and decisive on hover without noisy scale bounce.
- **Shape:** Parallelogram (`--blade-clip`, `12px` skew, `border-radius: 0`), minimum height `2.75rem` (`2.85rem` on hero actions, `44px` floor on mobile).
- **Primary (`.geo-action--primary`, hero `.btn-primary`, `.contact-form button`, `.paper-download`):** Fill `--geo-blade-active-bg` (`#123374` light / `#244ea3` dark), text `--geo-blade-active-text` (`#ffffff`), padding `0.65rem 1.45rem` (`0.7rem 1.55rem` hero, `0.85rem 2rem` contact submit), weight `600`–`700`.
- **Hover / Focus:** Background steps to `--geo-blade-active-hover` (`#1e428a` light / `#2f66d6` dark); hero and submit blades nudge right (`transform: translateX(4px)`) over `240ms var(--motion-ease-expo)`. Keyboard focus paints an inset gold ring (`box-shadow: inset 0 0 0 2px var(--geo-gold)`).
- **Secondary (`.geo-action--secondary`, hero `.btn-secondary`):** Fill `--geo-panel-bg`, text `--text-primary`, border `--border-emphasis` (top/bottom strokes on clipped hero blades so angled edges stay crisp), hover fills `--surface-hover` with `--color-primary-500` border.
- **Icon Step & Cinema Controls (`.story-step-btn`, `.carousel-button`, `.cinema-expand-btn`, `.lightbox-close`):** Square chamfered buttons (`2.35rem`–`2.5rem`, `44px`–`48px` in lightbox) clipped with `--clip-chamfer-sm`; cinema overlays sit on dark frosted slate (`rgba(15, 23, 42, 0.65)`–`0.80`) with white strokes and lock onto `--geo-gold` border on hover.

### Chips
Crisp chamfered filter controls and metadata tags that never resort to pill chrome on console stages.
- **Technology Filter Chips (`.tech-chip`, `.tech-more`):** Chamfered (`--clip-chamfer-sm`), height `2.15rem` (`2.65rem` on `<= 640px`), padding `0 0.8rem`, `--surface-raised` background, `1px solid var(--border-default)`, `--text-secondary` ink, optional `16px` tech logo (inverted via `.dark-logo` on dark surfaces when unselected, framed in a `#ffffff` `1px` pad when pressed), and tabular count.
- **Selected State (`[aria-pressed="true"]`):** Switches to `--geo-blade-active-bg` fill, `--geo-blade-active-text` (`#ffffff`), and `--geo-gold` tabular count. Dashed border marks the expandable `.tech-more` trigger.
- **Scope Selector Blades (`.scope-btn`):** Parallelogram (`--blade-clip`), height `2.6rem`, padding `0 1.25rem`, toggling `All` / `Featured` with the same active royal blade treatment.
- **Editorial Tags & Meta Chips (`.tag`, `.chip`, `.meta-chip`):** Used inside long-form articles and project cards; `.tag`/`.chip` use `6px` radius with `--color-primary-100` fill / `--color-primary-700` text (inverting in dark mode to `--color-primary-900` / `--color-primary-200`), while `.meta-chip` uses `8px` radius on `--surface-sunken`.

### Cards / Containers
Translucent architectural frames that let the living geometric SVG breathe behind content while anchoring scannable information.
- **Chamfered Console Panel (`.geo-panel`, `.panel`):** Asymmetric medium chamfer (`--clip-chamfer-md`), `--geo-panel-bg`, `1px solid var(--geo-hud-border)`, `backdrop-filter: blur(12px) saturate(135%)`, padding `clamp(1.35rem, 2.5vw, 2rem)`.
- **Project Card (`.project-card`):** Medium chamfer (`--clip-chamfer-md`), `--elevation-2` at rest, lifting `translateY(-4px)` with `--elevation-4, var(--shadow-primary)` and `--color-primary-500` border on hover. Houses a `16:9` media aperture (hover image scale `1.04` over `480ms var(--motion-ease-expo)`), an optional chamfered `.featured-badge` (deep royal blade fill + `6px` gold diamond), card body (`1.2rem 1.3rem`), tech tags, and a sunken footer strip.
- **Publication Paper Card (`.paper`):** 2-column chamfered panel (`11rem` role/flag aside + main citation column, collapsing to 1 column at `<= 760px`), pairing emerald diamond flags, bold self-attribution, parallelogram PDF download blade, and cobalt diamond tag separators.

### Inputs / Fields
Clean geometric fields tuned for high contrast across light and dark grounds and touch comfort on mobile.
- **Style:** `--input-bg` (`#ffffff` light / `#1e293b` dark), `1px solid var(--input-border)` (`#e2e8f0` / `#334155`), `--input-text` (`#0f172a` / `#f1f5f9`), high-contrast `--input-placeholder` (`#64748b` light >= 4.7:1, `#94a3b8` dark >= 5.3:1), cobalt caret (`caret-color: var(--color-primary-500)`). Search inputs clip to `--clip-chamfer-sm` at `2.75rem` height; contact form fields sit inside a `--clip-chamfer-lg` panel with `0.8rem 0.95rem` padding and cobalt-diamond-prefixed labels.
- **Focus:** `border-color: var(--input-border-focus)` (`--color-primary-500`) + `box-shadow: var(--focus-ring)` (`0 0 0 2px var(--color-primary-500)`).
- **Error / Disabled:** Error messages use `--color-danger-bg`, `1px solid var(--color-danger-border)`, and `--color-danger-text`; disabled fields use `--input-disabled-bg` and `--input-disabled-text` with `cursor: not-allowed`.

### Navigation
The defining architectural signature of the site: a console-grade 3D endless reel on desktop that gracefully folds into a thumb-first drawer on mobile.
- **3D Storm-4 Console Rail (`min-width: 1024px`):** Fixed `300px` (`--menu-rail-width`) translucent left rail displaying the geometric brand emblem (square frame, cobalt triangle, rotated gold core) and an endless vertical reel (`.menu-wheel` inside `.menu-wheel-fade` with vertical `12%`–`88%` alpha mask so the mask never flattens `preserve-3d`).
  - **Reel Geometry:** Each blade computes `translateY(offset * 48px) rotateX(offset * -15deg) rotateY(offset * -10deg) scale(max(0.5, 1.16 - |offset| * 0.16))` inside `perspective: 820px` (`--menu-perspective`), turning subtly toward the right as it moves while keeping centered blades larger (`1.16x`) and near-touching blades visible.
  - **Blade States:** Clipped with `--blade-clip` (`12px` skew), `1px solid var(--geo-hud-border)`, frosted `--glass-bg`, `translateZ(-10px) translateY(6px)` 3D shadow backplate, and a leading `7px` rotated `.blade-pip`. Active blade locks onto `--geo-blade-active-bg`, `#ffffff` text, `--shadow-primary`, and scales its diamond pip (`1.15x`) in `--geo-gold`. Focus paints `inset 0 0 0 2px var(--geo-gold)`.
  - **Utilities:** Profile badge (when signed in), bilingual `EN`/`FR` flag switcher, CV dropdown menu, and chamfered sliding sun/moon theme toggle stack neatly below the reel.
- **Mobile Sticky Bar & Slide-In Drawer (`max-width: 1023px`):** Top bar uses `--geo-header-bg` with chamfered `44px` hamburger and optional language-suggestion chip, sliding off-screen on scroll down (`top: calc(-44px - 1.7rem)`). Opening reveals a `min(88vw, 340px)` right drawer (`200ms` ease-out open, `160ms` ease-in close) with `52px`-tall chamfered links and bottom settings row, focus-trapped on `Tab` and dismissed via `Escape` or backdrop tap.
- **Footer:** Frosted `--surface-sunken` (`88%` mix, `blur(12px)`) band topped by a `1px` `--geo-hud-border` and a `2px` cobalt corner bar (`min(240px, 42vw)`), 3-column desktop grid (`1.35fr 0.85fr 1fr`), gold-diamond uppercase titles, and chamfered `2.6rem` social icon tiles.

### Signature Components
- **Story Mode Timeline (Home Stage 02):** Horizontal 4-chapter progress rail (`Home` narrative beats) with prev/next chamfered step buttons, tabular `1 / 4` counter, cobalt animated progress track (`420ms var(--motion-ease-expo)`), and four geometric pins (circle, rotated square, triangle, 5-point star) that fill cobalt when passed and scale to `1.22x` gold when active. Selecting any chapter smoothly steps the global SVG background and updates the split `.story-card` (`1.55fr` narrative + primary blade CTA / `0.75fr` chamfered fact tiles).
- **Cinema Stage Select & Marketplace Backdrop (Home Stage 03 + Projects):** Home pairs a `16:10` chamfered `.cinema-stage` viewport (with diagonal `cinemaWipe` entrance and bottom dark scrim) beside a vertical stack of `.roster-blade` tabs (thumbnail, title, 3-item tech stack, gold lock-on diamond, active `-6px` nudge toward the stage). On `/projects`, hovering or focusing any `.project-card` cross-fades the page's full-bleed `.projects-backdrop` to that project's cover image beneath dual-axis surface scrims.
- **Cinema Carousel & Fullscreen Lightbox (`app-carousel`):** `16:9` gallery clipped to `--clip-chamfer-lg` in cinema mode, driving screenshots with a `420ms` diagonal `slideWipe` polygon animation, chamfered prev/next/expand controls, tabular counter, and a responsive `16:9` thumbnail filmstrip (`minmax(112px, 1fr)`) with active gold corner diamonds. Clicking the stage opens a `rgba(2, 6, 23, 0.94)` blurred fullscreen lightbox supporting keyboard arrows, `Escape`, touch swipe, and a scrollable thumbnail strip.
- **Geometric Tech Arsenal Rings (Home Stage 04):** Three chamfered pillars (*On the Server*, *In the Browser*, *On Your Phone*) hosting `32s` continuous 3D orbital rings (`perspective: 920px`, `rotateX(-24deg)`) with counter-rotating upright tech billboards (`44px` logos + labels), auto-pausing on hover, off-screen (`IntersectionObserver`), or modal open, and flattening cleanly into static flex chips under `prefers-reduced-motion: reduce`.

## Do's and Don'ts

### Do:
- **Do** keep `src/assets/images/Ilustration-1-animated.svg` completely unmodified as the single fixed, full-screen, gesture-stepped background (`opacity: 0.62`, `object-fit: contain`), aligned along the longest viewport axis.
- **Do** pair active parallelogram blades and primary CTAs with `--geo-blade-active-bg` (`#123374` light / `#244ea3` dark) and `--geo-blade-active-text` (`#ffffff`), using `--geo-gold` (`#ffd70d`) for lock-on pips, diamond landmarks, and inset focus rings.
- **Do** define every dark-mode token override in both `[data-theme="dark"]` and `@media (prefers-color-scheme: dark) { :root:not([data-theme]) }` so explicit and automatic OS themes stay identical.
- **Do** draw focus rings with `box-shadow: inset 0 0 0 2px var(--geo-gold)` (or `var(--color-primary-500)`) on any element using `clip-path`, because `clip-path` cuts standard CSS outlines.
- **Do** transition explicit CSS properties (`transform`, `opacity`, `background-color`, `border-color`, `color`, `box-shadow`) using `--motion-ease-expo` (`cubic-bezier(0.16, 1, 0.3, 1)`), and honor `@media (prefers-reduced-motion: reduce)` on every animation and 3D ring.
- **Do** apply `.tabular` (`font-variant-numeric: tabular-nums`) to counters, dates, file sizes, and filter chip counts, and keep body reading widths within `52ch`–`72ch` (`48rem` max in articles).
- **Do** maintain accessible contrast floors across both themes — including `--text-placeholder` (`#64748b` light >= 4.7:1 on white, `#94a3b8` dark >= 5.3:1 on `#1e293b`) and `.dark-logo` inversion for black-ink SVG tech marks on dark surfaces.

### Don't:
- **Don't** create extra copies, alternate variants, synthetic pips, or looping auto-play states of `Ilustration-1-animated.svg`.
- **Don't** regress to generic SaaS bento grids, dense text walls, rounded pill buttons (`border-radius: 9999px`) on console chrome, or heavy WebGL/3D canvas bundles that violate Lighthouse budgets (FCP `< 1800ms`, LCP `< 2500ms`, CLS `< 0.1`, TBT `< 200ms`).
- **Don't** use `transition: all`, legacy neumorphism (`--neu-*`), aurora/mesh gradients, or multi-layer `.liquid-glass` shine/ripple bloat on new components; stick to `.geo-panel` frosted glass and explicit transitions.
- **Don't** place `backdrop-filter` inside the sliding mobile drawer (`.sidebar`), which forces full-screen main-thread re-rasterization on every frame.
- **Don't** hardcode brand hex colors (such as `#3572ef`) directly in component styles when a semantic token (`--color-primary-500`, `--geo-blade-active-bg`, `--geo-gold`) exists.
- **Don't** let wheel momentum leak between the desktop left rail and the right page pane, or start reel/background animations only after a gesture ends.
- **Don't** fabricate metrics, testimonials, or unverified claims; every card, fact tile, and project artifact must come from real biographical or API evidence.
