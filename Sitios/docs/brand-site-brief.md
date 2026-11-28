# n0icht Brand Site: Shared Brief

Read this file at the start of EVERY session, together with `docs/brand-site-plan.md`
(once it exists). Do not deviate from it without asking.

## Owner and goal
Martín Cabrera, online as **n0icht**. Software engineer (5+ years) focused on
backend and system design: taking products from zero to production.
Main stack: Python (FastAPI, Flask), Node.js/NestJS, Java, Vue 3, GCP, Docker,
Kubernetes, CI/CD.

- Always show the identity as "Martín Cabrera · n0icht". Render it as real HTML
  text, never inside an image.
- Person JSON-LD: `name: "Martín Cabrera"`, `alternateName: "n0icht"`.
- The site must communicate "I design, build, ship and operate production
  systems" and convert visitors (recruiters, clients, engineers) into contacts.
  Atmosphere never beats readability or the main message.

## Repository constraints (integrate, never restructure)
- Node 22, SvelteKit 2 running on Svelte 5 but written in **Svelte 4 syntax**
  (`export let`, `$:`, stores, `on:click`, `<slot>`). Do NOT use runes
  (`$state`, `$derived`, `$props`, snippets). Do not migrate existing code.
- Vite 5. `adapter-static`: everything is prerendered. No server endpoints, no
  form actions, no runtime server code. Browser-only code (Three.js, `window`,
  `matchMedia`, WebGL) must live in `onMount` or dynamic imports and must not
  break prerendering.
- Deployment: Docker Compose + Caddy 2 on Hetzner Cloud, Cloudflare DNS,
  GitHub Actions. Do not touch Docker, Caddy, CI, or DNS unless strictly
  required; if required, show the exact diff and the reason first.
- Follow existing conventions (folders, naming, styling approach, lint,
  formatting, tests) over your own preferences.

## Brand assets
- Logo: `static/brand/logo-b-glyph-mark.svg` (identicon-style 5x5 symmetric
  pixel grid, amber cells, one green cell at the bottom, dark rounded square).
  Use the SVG as provided; never redraw it.
- Uses: favicon, nav logo next to the text "Martín Cabrera · n0icht", boot/loading
  indicator, footer seal, base of the OG image.
- Motif: square pixel cells are the visual language (loaders, hover effects,
  decorative grids). The single green cell means "active / online / output"
  (status dots, terminal cursor, current pipeline stage).

## Creative direction
Industrial cyberpunk / control-room with a terminal soul: factory SCADA panel
meets blueprint meets hacker terminal. Tasteful, never a wall of Matrix rain
behind text.

- Tokens (CSS variables, nothing hardcoded):
  background `#0B0D10`, panels `#12161B`, borders `#232A33`,
  primary accent amber `#FF6A00`, secondary phosphor green `#39FF88`,
  tertiary steel cyan `#5CE1E6` (sparingly), text `#E6EDF3`, muted `#8B98A5`.
  Adjust slightly if contrast fails WCAG AA.
- Fonts: JetBrains Mono (code, terminal, labels) + ONE technical display font
  for headings (Space Grotesk, Chakra Petch, or Rajdhani). Self-host woff2 in
  `static/fonts/` with `font-display: swap`. No external font CDNs.
- Details: subtle scanlines, faint noise, thin blueprint grid, hazard-stripe
  accents, corner brackets on panels, monospace micro-labels (`SYS//01`,
  `STATUS: ONLINE`).

## 3D background concept
A living system-architecture graph: low-poly nodes (services, DBs, queues,
caches) joined by thin glowing lines on a blueprint grid, with small data
packets travelling along the edges.
- Scroll: the camera travels through the graph following
  Idea -> Design -> Build -> Test -> Deploy -> Observe, synced with sections.
- Pointer: gentle parallax and node hover glow.
- Click: a pulse/request propagates from the nearest node (ripple + packets).
- Vanilla Three.js (no Threlte unless already installed), lazy-loaded.

## Sections (in order, adapted to existing routing)
1. Hero: terminal boot sequence + working mini command line
   (`help`, `whoami`, `ls projects`, `cat stack`, `contact`, `deploy --prod`).
   Tagline "From zero to production." CTAs: View projects / Contact.
2. 0 -> Production pipeline (scroll-driven, linked to the 3D scene).
3. Projects / case studies (problem, architecture diagram, decisions and
   trade-offs, stack, result, links), data-driven from one typed file.
4. System Design Playground (client-side simulator: Client -> API -> DB with
   toggles for cache, load balancer, queue, read replica; live latency,
   throughput and failure behavior).
5. Stack as an instrument panel (gauges/status panels, no percentage bars).
6. Experience (outcome-oriented timeline).
7. Writing/notes (optional, behind a flag).
8. Contact (terminal-style form; adapter-static means mailto + socials or an
   external form endpoint configured by a public env var).
Global: sticky minimal nav, Cmd/Ctrl+K command palette, meaningful hover and
focus states.

## Non-functional requirements
- Lighthouse mobile Performance >= 90; Three.js and the playground are
  code-split and never block LCP.
- Accessibility: semantic HTML, keyboard-navigable terminal and palette,
  visible focus, AA contrast, `aria-live` for terminal output, canvas
  `aria-hidden`, `prefers-reduced-motion` respected, WebGL fallback.
- Responsive: verified at 360px, 768px, 1280px+.
- SEO: title/meta/OG, Person JSON-LD, sitemap if the repo has one.
- Content (copy, projects, experience, stack, links) lives in typed files under
  `src/lib/content/`, never hardcoded in components. Unknown data gets a
  realistic placeholder marked `TODO(content)`.

## Engineering rules
- Branch `feat/brand-site`. Small conventional commits.
- Before finishing any milestone run: lint, format, `svelte-check`, tests, and
  `vite build`. All must pass.
- Minimum new dependencies (expected: `three`, `@types/three`). Pin exact
  versions. Justify anything else in the plan.
- No secrets, no tracking scripts, no runtime CDNs, no unrelated file changes.
- Add Vitest tests where a runner exists (terminal command parser, playground
  simulation, content schema validation).

## Workflow rules
- One milestone per session. Do only what the milestone prompt asks.
- At the end of each milestone: commit, append a short entry to the Progress
  section of `docs/brand-site-plan.md` (what was built, decisions, open
  `TODO(content)` items), give a summary (files changed, how to run it, known
  limitations), then STOP and wait for my review.