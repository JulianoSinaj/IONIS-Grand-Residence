# CLAUDE.md — Agency-Grade Web Build Blueprint

Awwwards-level sites only. Bespoke, choreographed, intentional. No generic "AI-template" output. These rules override defaults.

## 0. Project Brief
- **Concept / audience / tone:** "THE IONIS GRAND" — a 28-story sculptural waterfront landmark in Vlora, Albania, directly adjacent to Vlora Marina and the Ionian Sea. Target audience: international high-net-worth buyers, luxury real estate collectors, and design-literate investors. Tone: Awwwards "Site of the Day" architectural monograph meets interactive 5-star coastal showroom (inspired by Aman, Foster + Partners, and luxury architectural studios). ZERO corporate SaaS templates, ZERO bloated contact forms, ZERO newsletters, ZERO boring boxed grids. 100% focus on breathtaking visual craft, dramatic light/dark contrast, tactile motion, and unforgettable interactivity.
- **Stack:** Next.js (App Router) + TypeScript (strict) + Tailwind CSS + GSAP (`@gsap/react`, `ScrollTrigger`, `SplitText`, `CustomEase`) + Lenis smooth scroll + Framer Motion (springs & shared-element `layoutId` morphs) + Lucide icons.
- **Reference mood & assets:** real local media in `public/images/` and `public/video/` (`renders/pool-day.webp`, `renders/pool-night.webp`, `renders/promenade-day.webp`, `renders/promenade-night.webp`, `lobby.webp`, `entrance.webp`, `hero-mobile.mp4`, `hero.mp4`).
- **Signature moment (the one thing people remember):** the **"28-Story Architectural Elevation & Blueprint Command Deck"** — a museum-grade floor-and-floorplan explorer: glide through all 28 stories with live elevation telemetry, then morph into a multi-layered dark-studio CAD blueprint with unit sightlines, zoom/pan, and a frosted-glass residence dossier.

Chapters, tokens and the motion spec live in `DESIGN.md`. Read it before any UI work; to add a page follow `DESIGN.md` §8 (§2 settled rules, §18 rejected ideas).

## 1. Execution Pipeline — MANDATORY ORDER
Do not write code until steps 1–5 are done. State each step briefly as you complete it.

1. **Brief & direction** — `superpowers:brainstorming` (new builds). Lock concept, audience, signature moment.
2. **Anti-slop baseline** — `no-ai-design-slop` (rules to avoid) + `design-taste-frontend` (taste bar).
3. **Design system** — `ui-ux-pro-max` (palette, font pairing, style, UX rules) → `design-system` (tokens: primitive → semantic → component). Persist output to `DESIGN.md`.
4. **Visual direction** — `frontend-design` (bold aesthetic POV, distinctive type, layout). For agency/portfolio/editorial builds also load the closest of: `build-awwwards-quality-sites`, `editorial-portfolio-chapters`, `documentary-brutalist-agency`, `scroll-world-storytelling`, `deyana-art-direction`. Optional: `impeccable`, `hallmark`.
5. **Motion plan** — `cinematic-gsap-lenis-motion-system` + `animation-systems` for scroll/GSAP; `animate` (should it move? purpose, curve, duration, interrupt, exit); `choreograph` for staggers/sequences; `emil-design-eng` / `apple-design` for polish and spring feel. Write a motion spec (entrances, scroll beats, hover, page transitions) in `DESIGN.md` before coding.
6. **Build** — follow §2–§4. Use `ui-styling` (shadcn/Tailwind), `vercel-react-best-practices`, `vercel-composition-patterns`, `vercel-react-view-transitions` for route transitions.
7. **Harden** — `animation-performance`, `interrupt-ui`, `fix-layout-shift`, `mobile-native`, `break-ui` (worst-case data), `review-animations`.
8. **Audit** — `audit-ai-design-slop`, `web-design-guidelines`, `frontendchecklist` MCP (`audit_url`, `review_code`).
9. **Visual QA loop** (§5), then `superpowers:verification-before-completion`.

Skip a step only if the user says so, and say which you skipped.

## 2. Live Docs & Component Sourcing
**Context7 is mandatory before writing library code.**
- Before any GSAP, ScrollTrigger, SplitText, CustomEase, Motion/Framer, Lenis, Tailwind, Next.js, Three.js/R3F, or modern-CSS syntax: `resolve-library-id` → `query-docs` (pass the installed `version`). Never write these APIs from memory.
- Modern CSS (`@property`, `animation-timeline`, `view-transition`, `clamp()`, container queries, `color-mix`, `oklch`): query first, add fallbacks.
- If Context7 fails, say what went unchecked.

**Never hand-build basic UI. Source, then adapt.** Order of preference:
1. **AnimatedWebs MCP** (installed): `search_catalog` / `get_component` / `get_background` / `get_style_reference` for heroes, text effects, backgrounds. Ask the user before spending credits or generating.
2. **21st.dev, Aceternity UI, Magic UI, shadcn/ui** registries. Install via their CLI (`npx shadcn@latest add <registry-url>`). No 21st.dev MCP is configured: use the registry CLI, or run `website-builder-setup` to install it.
3. **Radix / Base UI primitives** for behavior and a11y when nothing fits.
4. Custom-build only the signature moments.

Adapt every pulled component: retheme to tokens, replace default copy/radii/shadows, retune motion to the project's easing. A component used unmodified is a failure.

## 3. Animation & Interaction Standards
**GSAP (React)**
- `useGSAP()` from `@gsap/react` only; pass `{ scope: ref }`; use `contextSafe` for handlers. No raw `useEffect` + gsap.
- Register plugins once: `gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, CustomEase)`.
- ScrollTrigger: `scrub: 0.5–1` (smoothed, never `true` for hero beats), `pin` with `anticipatePin`, `invalidateOnRefresh`, call `ScrollTrigger.refresh()` after fonts/images load. Pair with Lenis (`lenis.on('scroll', ScrollTrigger.update)`, drive Lenis from `gsap.ticker`, `lagSmoothing(0)`).
- SplitText: `autoSplit: true` + `onSplit` for responsive re-split; mask lines (`mask: "lines"`) for reveals; revert on cleanup. Wait for `document.fonts.ready`.
- CustomEase: define named project eases once in `lib/motion.ts` and reuse. No inline magic numbers.
- Use `gsap.timeline()` with labels and position params for choreography; stagger with `from`/`ease`, never uniform linear delays.
- Kill/revert everything on unmount. Handle `matchMedia` for breakpoints.

**Motion/Framer & springs**
- Springs for interactive/physical feedback (`stiffness`/`damping`/`mass` or `visualDuration`+`bounce`); tweens with custom cubic-bezier for choreographed reveals.
- Layout/shared-element via `layout`/`layoutId`; exits via `AnimatePresence`. Gestures stay 1:1 with the pointer and interruptible (`gestures` skill).

**Hard rules**
- Animate **only** `transform`, `opacity`, `filter`, `clip-path`. Never `width/height/top/left/margin`. Use `will-change` sparingly and remove after.
- No `linear`, no default `ease`. Entrances ease-out (expo/quart-style), exits shorter than entrances. UI feedback 150–300ms; reveals 600–1200ms.
- Zero abrupt transitions: every state change (hover, route, menu, modal, loader) is eased and interruptible; no jumps on rapid trigger.
- Honor `prefers-reduced-motion`: replace movement with fades or disable; never block content.
- Set initial hidden states in CSS/`gsap.set` to avoid FOUC; no layout shift from animation.
- Target 60fps. Verify with `animation-performance`.

## 4. Aesthetic Guardrails
**Banned:** default 3-column card grids; centered-hero-plus-3-features layouts; purple/blue gradient blobs; Inter/Roboto/system-ui as display type; unmodified shadcn/Tailwind defaults (`rounded-lg shadow-md gray-*`); emoji icons; lorem ipsum; stock "Welcome to…" copy; identical section rhythm; uniform padding everywhere.

**Required:**
- **Typography:** distinctive display + refined text pairing (from `ui-ux-pro-max`). Self-host via `next/font`. Fluid scale with `clamp()`; tight tracking/leading on display, optical balance, `text-wrap: balance`. Type is a primary design element: scale contrast, mixed weights/italics, oversized moments.
- **Color:** intentional system in `oklch` CSS variables: 1 dominant, 1 sharp accent, tonal neutrals (tinted, never pure `#000/#fff` or gray-500). Semantic tokens only; contrast ≥ 4.5:1 for text.
- **Layout:** asymmetry, overlap, broken grids, deliberate whitespace, varied section rhythm, editorial composition. Full-bleed vs. contained contrast.
- **Depth:** layered surfaces, grain/noise, multi-layer shadows, blur/glass used with intent, parallax at differing speeds, masks and clip-path reveals.
- **Micro-interactions:** magnetic buttons, custom cursor (fine-pointer only), hover states with motion and feedback, text/line reveals, marquee, scroll progress, page transitions, designed loading state.
- **Responsive:** fluid type/spacing (`clamp`, `svw/dvh`, container queries), designed mobile (not shrunk desktop), touch targets ≥ 44px, no hover-only affordances, `100dvh` not `100vh`.
- **A11y & perf:** semantic HTML, visible focus, keyboard paths, alt text, LCP < 2.5s, images via `next/image` (AVIF/WebP), lazy-load heavy WebGL/video, no CLS.

## 4.1 Section Sizes (client, 2026-12-22)
| Section | From 64rem up | Phone |
|---|---|---|
| Hero (every page) | exactly `100svh`, no `min-height`, at any window size or zoom | exactly `100svh` |
| Every other chapter | `--chapter-h`: `clamp(34rem, 72svh, 48rem)` (648px at 1440×900) | follows its content |
| Altitude deck (`#tower`) | `max(100svh, 36rem)` | same |
| Contact form, home sizes, questions pointer | follows its content | follows its content |

- The token lives in `styles/tokens.css`. New chapters use `var(--chapter-h)`, never their own height.
- On the home page the story's picture and frieze together make one `--chapter-h`.
- The fixed height overrides "varied section rhythm" in §4: vary layout, tone and bleed instead.

## 4.2 Colors (client, 2026-12-22): use only these
| Color | Value | Token | Use |
|---|---|---|---|
| **Blue** (Ionian) | `oklch(0.172 0.045 259)` | `--obsidian-950` / `-900` | every dark ground; ink on white |
| **White** (cold) | `oklch(0.982 0.002 250)` | `--frost-100` | every light ground |
| **Ivory** | `oklch(0.955 0.012 75)` | `--ivory` | type on blue |
| **Gold** on blue | `oklch(0.845 0.078 80)` | `--champagne-300` | accent and the solid action |
| **Gold** on white | `oklch(0.5 0.094 68)` | `--brass-600` | accent on light (contrast) |

- No second blue (no navy, sea or teal), no blue glows or blue-to-blue gradients. No new accent color.
- The only lighter steps: the other `--frost-*`, `--champagne-*`, `--ivory-*` and `--obsidian-800/700` (raised controls on blue).
- In components use the semantic tokens (`--surface`, `--ink`, `--accent`, `--action`) set by `data-tone`, never literal values. Scrims over photos use the blue with alpha.
- Exception: blueprint drawing ink (`--plan-*`) inside the floor plan.

## 5. Visual QA Loop — REQUIRED BEFORE "DONE"
Use the Playwright MCP (or Chrome DevTools MCP). Never claim a UI task complete without it.

1. Start dev server; `browser_navigate` to each changed route.
2. **Desktop:** `browser_resize` 1440×900 → `browser_take_screenshot` (viewport + full-page by scrolling through sections).
3. **Mobile:** `browser_resize` 390×844 → repeat.
4. Check, at both sizes:
   - `browser_console_messages`: zero errors/warnings (hydration, GSAP, 404s).
   - Horizontal overflow: `browser_evaluate` → `document.documentElement.scrollWidth <= innerWidth`.
   - Clipped/overlapping text, broken wrapping, unreadable contrast, tap targets.
   - Animations: scroll through every trigger; hover/click key interactions; screenshot mid-state; confirm no flash, jump, stuck pin, or stale ScrollTrigger after resize.
   - Reduced motion: `browser_emulate_media` `reducedMotion: reduce` → page still usable.
5. **Self-correct:** fix every defect found, re-run steps 2–4. Loop until clean. Cap at 5 iterations, then report what remains.
6. Run `frontendchecklist` `audit_url` on the local URL; resolve high-severity items.
7. Final report: viewports tested, issues found/fixed, anything unresolved. State plainly if something wasn't verified.

## 6. Conventions
- Structure: `components/ui` (adapted primitives), `components/sections`, `lib/motion.ts` (eases, durations, springs), `styles/tokens.css`, `DESIGN.md` (concept, tokens, motion spec).
- TypeScript strict; no `any`. Small composable components; no prop-boolean sprawl.
- Ask before: installing paid/credit-spending tools, deploying, destructive git actions.
- Be concise in chat; put decisions in `DESIGN.md`.
