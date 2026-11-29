# Design spec v2: Iago Salomon portfolio
Replaces v1. Decided by Iago on Nov 28, 2026, after reviewing prototypes. v1 (purple-tinted black, lavender text, mono labels) was rejected because it read like a code editor, not a website.

## Design language: loud voice, quiet details
- **Loud:** the hero, the work selector and the timeline finale. Big type, your photo, solid purple fields, real motion.
- **Quiet:** everything else. Short lines, generous space, few borders, no decoration.
- **Personality first:** "this is who I am" is the first thing a visitor feels (reference: Dennis Snellenberg's hero).
- **Numbers are the loudest text** on any page that has them.
- **Anti-goals:** code-editor look (mono everywhere, hairline boxes, pill chips, lavender text on black), neon, glows, gradients, glassmorphism.

## Colour
Two modes. Home and case-study headers are **dark and electric**; case-study bodies are **light and editorial**.

| Token | Value | Use |
|---|---|---|
| `--black` | `#0A0A0A` | Home background, case-study header, footer |
| `--white` | `#FFFFFF` | Text on black and on purple |
| `--grey-on-black` | `#CFCFCF` | Secondary text on black |
| `--line-dark` | `#222222` | Dividers on black |
| `--purple` | `#7C3AED` | Solid fields: open work row, primary buttons, timeline finale, page-transition wipe |
| `--purple-light` | `#A78BFA` | Purple text on black (numbers, the rotating role word) |
| `--paper` | `#F4F1EC` | Case-study body background, light sections |
| `--ink` | `#0A0A0A` | Text on paper |
| `--grey-on-paper` | `#4A4A4A` | Secondary text on paper |
| `--line-light` | `#DDD8CF` | Dividers on paper |
| `--purple-deep` | `#6D28D9` | Purple text and buttons on paper (numbers, links) |

Rules:
- Purple is a **field or a number**, never body text.
- Solid `--purple` blocks are reserved for key moments (open row, buttons, timeline finale). If everything is purple, nothing is.
- All pairs meet WCAG AA: white on `--purple` ~6:1, `--purple-light` on black ~7:1, `--purple-deep` on paper ~6.5:1.

## Type
| Role | Font | Notes |
|---|---|---|
| Display, UI and body | **Inter Tight** (400, 500) | Tight tracking on big sizes (−2% to −4%) |
| Numbers and occasional italic emphasis | **Instrument Serif** (regular, italic) | All metrics like "22 → 42" |
| Labels | Inter Tight, small | **Mono is retired** except where code is literally shown (e.g. the "engineer" hero background) |

| Token | Size (mobile → desktop) | Use |
|---|---|---|
| `--fs-name` | 64px → 200px | Your name in the hero, edge to edge |
| `--fs-h1` | 40px → 72px | Case-study title |
| `--fs-row` | 28px → 56px | Work selector row titles |
| `--fs-metric` | 40px → 88px | Instrument Serif numbers |
| `--fs-h2` | 26px → 36px | Section headings |
| `--fs-body` | 17px → 19px | Body, max 68ch |
| `--fs-small` | 14px | Captions, meta |

Weights 400 and 500. Sentence case, except your name.

## Spacing and shape
- Spacing scale (px): 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192.
- Max width 1440px; the hero name runs edge to edge.
- Radius: 999px on buttons (pill), 12px on images and cards. No shadows. Borders only as dividers between rows.

---

## Home page (dark)

### 1. Hero: "you stay, the world changes"
- Full-bleed hero. **A cut-out photo of Iago** (background removed) stays fixed.
- Behind him, background scenes cycle every ~2.5s with a crossfade or wipe: **engineer → designer → operator → AI builder** (words to confirm). Real material where possible: code or a Make scenario, Figma/Webflow work, the shop floor or dyno, the agent flow. Unsplash fills gaps.
- Your name huge in white. Under it, the rotating role word in `--purple-light`, synced with the background, then the positioning line: "I connect business problems, people and tools, including AI, into systems that work."
- Text never moves while scenes change (5-second read).
- On load, the name rises in line by line.
- Reduced motion: one static scene, no cycling. Mobile: photo crops to upper body, name scales down, cycling continues.
- **Needs:** photo shoot (waist-up, good light, plain contrasting background, 10 to 20 takes).

### 2. Work selector: rows that open
- Big rows: number, title, headline metric always visible.
- Hover, focus or tap opens one row at a time. The open row becomes a solid `--purple` field with white text and shows: a meta line (role · when · built in), a two-sentence story, tools as plain text, an **"Open case study →"** button (black pill), and a **live mini-visual** unique to each project:
  - Eurofest: bars grow 22 → 29 → 42
  - AI agents: a bar shrinks from hours to minutes
  - Website/SEO: score counts 65 → 100
  - Others: defined per case study
- Height animates smoothly; other rows make room. Keyboard: Tab focuses a row, Enter opens it.
- Optional later: list/grid toggle with a Flip morph (Joffrey Spitzer).

### 3. Timeline: how I got here
- Vertical timeline: year on the left, one milestone per row, short plain copy.
- **Three skill meters (tech, design, business)** pinned at the top of the section fill as milestones light up on scroll. Each milestone is tagged with the skills it built. Meters show no numbers.
- **Finale:** a solid `--purple` card lights up: "Product + AI implementation. Tech + design + business. This is who I am."
- Milestones: 2018 CS degree · 2019 Apple Developer Academy · 2020 Itaú · 2022 CI&T / J&J · 2023 Brazil → Calgary (`TODO:` confirm in or out) · 2024 SAIT UX · 2024 Sheni's (`TODO:` confirm years)
- Reduced motion: everything lit, meters full.

### 4. Contact
- A big closing line, quiet links (email click-to-copy, LinkedIn, resume). Footer: "Built with Claude Code. Read how →"

---

## Case-study pages (dark header, light body)
- **Header (`--black`):** breadcrumb, a small "Iago Salomon · Product + AI" identity line (many visitors arrive by direct link and never see the home page), H1, one-line summary, and the stat row with numbers in `--purple-light`.
- **Body (`--paper`):** facts block, sections, decisions table, the pipeline diagram and the results visual, with numbers and links in `--purple-deep`.
- **End:** contact block (not just "next case") + next case study.
- Full wireframe: `TODO:` next design step.

---

## Motion
| Pattern | Spec |
|---|---|
| Name and heading reveal | SplitText lines, masked, from `yPercent: 100`, 0.9s, stagger 0.08, `expo.out`, after fonts load |
| Hero scenes | Crossfade or clip-path wipe, 0.7s, every ~2.5s; role word swaps in sync |
| Work row open | Height + colour transition 0.5s `power3.out`; mini-visual starts after the row opens |
| Number counters | Proxy tween, `snap: 1`, 1.2 to 1.4s `power2.out`; final values in the HTML |
| Timeline | Scroll-linked: milestone lights at `top 70%`; meters ease to new width over 0.6s; finale at section end |
| Page transition | Home row morphs into the case-study header (`transition:name`), or a `--purple` wipe |
| Signature (case study) | Pipeline draws itself on scroll (DrawSVG); Eurofest funnel counts up |

Reduced motion, mobile and Astro lifecycle rules are unchanged from v1: `gsap.matchMedia()`, no pinning under 768px, init on `astro:page-load`, clean up on `astro:before-swap`.

## Accessibility and performance
Unchanged: semantic HTML, skip link, visible focus ring (2px `--purple`), Lighthouse 95+, test at 375 / 768 / 1440px. Hero scene images must be compressed (AVIF/WebP) and preloaded one ahead.

## Status
- Approved: design language, colour (1 + 2 mix), type, hero concept, work rows v2, timeline.
- Next: case-study page wireframe → high-fidelity mockups → motion prototype → build.
- Build is on hold until the mockups are approved.
