# Design spec: Iago Salomon portfolio
Phase 1 output. Claude Code builds from this file. Approved direction: **purple-tinted black** (variant 2), chosen by Iago on Nov 28, 2026.

## Feel
Minimal, smooth, premium and calm. Dark, with purple used like a highlighter: it always means "look here." Results come first. Reference level: Joffrey Spitzer (restraint, line reveals, quiet transitions) and Gabriel Contassot (clip reveals, colour wipe).

**Anti-goals:** no neon, no glows, no gradients, no glassmorphism, no particle backgrounds. Those push purple-on-black toward a crypto or gaming look. If an effect doesn't explain something, cut it.

---

## Colour tokens
| Token | Value | Use |
|---|---|---|
| `--bg` | `#0B0A10` | Page background (near-black with a violet cast) |
| `--surface` | `#17122A` | Cards, metric blocks, tables |
| `--surface-2` | `#1F1838` | Hover state of cards, table header row |
| `--border` | `#2E2450` | Hairlines, card borders (1px or 0.5px) |
| `--text` | `#EEEAF7` | Headings and body text |
| `--text-muted` | `#9F96B8` | Secondary text, labels, captions |
| `--accent` | `#C4B5FD` | Metrics, links, mono labels, active states, diagram strokes |
| `--accent-strong` | `#8B5CF6` | Focus rings, button backgrounds (with `--bg` text), the wipe transition |

Rules:
- Body text is always `--text` or `--text-muted`, never purple.
- Purple appears on: headline numbers, mono labels, links, focus states, the pipeline diagram and the funnel. Nothing else.
- All text must meet WCAG AA. `--text` and `--accent` on `--bg` and `--surface` pass comfortably; check `--text-muted` on `--surface-2` if used there.

## Typography
| Role | Font | Notes |
|---|---|---|
| UI and body | Geist (400, 500) | Self-host via `@fontsource` or the `geist` package; `font-display: swap` |
| Big numbers and occasional display | Instrument Serif (400) | Used for metrics like "22 → 42"; italic allowed for one word of emphasis in the hero |
| Labels, tags, code-style metadata | JetBrains Mono (400) | Small sizes only; lowercase, e.g. `eurofest / 5 days` |

Type scale (fluid with `clamp()`, mobile → desktop):
| Token | Size | Line height | Use |
|---|---|---|---|
| `--fs-hero` | 40px → 72px | 1.05 | Home hero line |
| `--fs-h1` | 34px → 56px | 1.1 | Case-study title |
| `--fs-metric` | 44px → 80px | 1.0 | Instrument Serif numbers |
| `--fs-h2` | 24px → 32px | 1.2 | Section headings |
| `--fs-body` | 17px → 19px | 1.6 | Body copy, max 68ch |
| `--fs-small` | 14px | 1.5 | Captions |
| `--fs-label` | 12px | 1.4 | Mono labels |

Weights: 400 and 500 only. Sentence case everywhere.

## Spacing, grid, shape
- Spacing scale (px): 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Section gaps 96 → 128 desktop, 64 mobile.
- Grid: 12 columns, max width 1280px, 24px gutters desktop; 4 columns, 20px margins mobile.
- Radius: 10px cards, 6px small elements, 999px pills only for tags.
- Borders: 1px `--border`. No shadows.

---

## Pages

### Home (`/`)
1. **Nav:** name left, links right (Work, About, Resume, Contact). Mono, small. Sticky, background `--bg` at 85% with no blur.
2. **Hero:** mono label `product + ai implementation`, then the positioning line in `--fs-hero`: "I connect business problems, people and tools, including AI, into systems that work." Under it, one line on who I am and where I'm headed. Two links: View work, Download resume.
3. **Featured work:** 3 case cards, stacked full width on mobile, 3 across (or 1 large + 2) on desktop. Each card: Instrument Serif metric in `--accent`, mono label, title, one-line summary, "Read case study →".
4. **Engineer to product:** short story block. Itaú, CI&T / J&J, Apple Developer Academy, Sheni's. A simple horizontal timeline on desktop, vertical on mobile.
5. **Also built:** compact rows for phase 2 work and the cloud migration (title, one line, mono tag).
6. **Contact:** email (click to copy), LinkedIn, resume. Footer note: "Built with Claude Code. Read how →" linking to `/build`.

### Case study (`/work/<slug>`)
Follows the case-study shape in CLAUDE.md.
1. **Header:** mono breadcrumb, H1 that contains the headline number where possible, one-line summary.
2. **Stat row:** 2 to 3 metrics in `--surface` cards (Instrument Serif number + mono label).
3. **Facts block:** key-value list: Role, When, Built in, Tools, Team.
4. **Sticky section index** on desktop (left column, mono, current section in `--accent`). Hidden on mobile; replaced by a thin reading-progress line under the nav.
5. Body sections with outcome-first subheads.
6. **Decisions and trade-offs:** a real `<table>`, `--surface` background, header row `--surface-2`.
7. **What I built:** the pipeline diagram (see signature moments).
8. **Results:** the funnel or before/after visual.
9. **Next case** teaser at the bottom.

Numbers are always live HTML text (never images), with the final value in the markup.

---

## Motion
Libraries: GSAP (SplitText, ScrollTrigger, DrawSVG, Flip as needed), Lenis, Astro view transitions with `<ClientRouter />`.

| Pattern | Spec |
|---|---|
| Heading reveal | SplitText `type: "lines", mask: "lines"`; from `yPercent: 100`; 0.9s; stagger 0.08; `expo.out`. Run after `document.fonts.ready`. `aria: "auto"`. |
| Content fade-up | 24px rise + opacity, 0.6s, `power2.out`, triggered at `top 85%`, once. |
| Image and screenshot reveal | `clip-path: inset(100% 0 0 0)` → `inset(0)`, inner image scale 1.15 → 1, scrubbed. |
| Page transition | Card on home morphs into the case-study header via `transition:name`. Fallback: a `--accent-strong` block wipes up (0.5s `power3.in`), swap, wipes away. |
| Metric counters | Proxy object tween, `snap: 1`, 1.4s `power2.out`, once at `top 80%`. Final values already in HTML. |
| Link hover | Underline draws left to right, 0.3s. |
| Smooth scroll | Lenis synced to ScrollTrigger via the GSAP ticker, `lagSmoothing(0)`. |

Durations stay between 0.3s and 1.4s. One easing family per pattern. Nothing loops.

### Signature moments
1. **Pipeline that draws itself** (Eurofest "What I built", reusable for AI agents): the section pins on desktop; as you scroll, each step lights up in order (Free application → Owner approves → Invoice sent → Paid → Confirmation) and DrawSVG draws the connector between them in `--accent`. Steps use `--surface` cards. Mobile: no pin, a stacked list with static connectors.
2. **Funnel counter** (Eurofest results): three bars for Aug 19 / Aug 20 / Aug 24 grow to 22, 29, 42 while the numbers count up. Bars in `--accent` at decreasing opacity.

### Reduced motion and mobile
- Wrap all motion in `gsap.matchMedia()`. Under `prefers-reduced-motion: reduce`: no smooth scroll, no pins, no counters (final numbers shown), headings appear with a simple 0.2s fade or instantly.
- Under 768px: no pinning, lighter reveals, no hover-only information.
- Astro lifecycle: init on `astro:page-load`, kill ScrollTriggers and revert SplitText on `astro:before-swap`, scope with `gsap.context()`.

---

## Accessibility and performance
- Semantic landmarks, one H1 per page, skip link, visible focus ring (2px `--accent-strong`, 2px offset).
- Lighthouse 95+ on all four scores. Fonts subset and preloaded. Images in AVIF/WebP with width and height set. GSAP plugins imported only on pages that use them.
- Test at 375px, 768px and 1440px.

## Build order for Phase 2a
1. Tokens file, fonts, base layout, nav, footer
2. Home page with real draft content
3. Case-study template with the Eurofest draft
4. Motion layer: reveals, transitions, counters
5. Signature pipeline and funnel
6. Reduced-motion and mobile pass

Each step on its own branch with a Vercel preview, approved by Iago before merge.
