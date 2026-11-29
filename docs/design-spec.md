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

## Case-study pages (dark header, light sheet)
Wireframe approved Nov 28, 2026.

1. **Nav + identity line** (`--black`): "Iago Salomon · Product + AI" for direct-link visitors.
2. **Header** (`--black`): breadcrumb + date, H1 with the headline number in it (Instrument Serif, `--purple-light`), one-line summary.
3. **Stat row:** 2 to 3 numbers that count up once. This is the morph target when a home-page row opens into the case study.
4. **The sheet** (`--paper`, 24px top radius): slides up over the header (see motion). Inside it:
   - Sticky section index on the left (desktop); current section in `--purple-deep`. Mobile: a thin progress line under the nav.
   - Facts block (role, when, built in, tools)
   - Context, problem, what I found: outcome-first subheads, evidence (screenshot + key numbers) beside the text
   - Decisions and trade-offs: a real table; on mobile each row becomes a card
   - What I built: **signature 1**, the pinned pipeline
   - Results: **signature 2**, the funnel or before/after visual
   - What I learned: **big pull-quote lines** (Instrument Serif), quotable in interviews
   - What's next
   - Gallery: screenshots and artifacts, click to enlarge
5. **Contact** (`--black`, revealed as the sheet lifts away): "Want this kind of thinking on your team?" + Email me (purple pill), LinkedIn, Resume.
6. **Next case:** styled like a home-page work row and opens the same way, so the site feels like one system.

Smaller case studies skip sections they don't need; the order never changes.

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

### The sheet slide-over (case studies)
- The dark header is pinned. As you scroll, the `--paper` sheet slides up over it with 24px rounded top corners.
- Underneath, the header scales to 0.92 and fades to ~0.35 opacity, scrubbed to scroll, so it feels tucked away.
- At the end, the sheet scrolls off the top and reveals the pinned dark contact section underneath (reveal-footer pattern).
- Mobile: same effect, lighter (no scale, fade only). Reduced motion: a normal page with no pinning.

### Motion all around (every section moves, nothing waits on it)
| Where | Motion |
|---|---|
| Nav | Hides on scroll down, returns on scroll up |
| Section subheads | Masked line reveal |
| Body paragraphs | 16px fade-up, small stagger |
| Facts block | Items cascade in, 0.05s stagger |
| Evidence screenshots | Clip-path reveal, inner scale 1.1 → 1 |
| Key numbers in text | Count up once on entry |
| Decisions table | Rows cascade in top to bottom |
| Sticky index | Active item slides a purple marker to the current section |
| Pull quotes | Word-by-word reveal, scrubbed to scroll |
| Gallery | Staggered clip reveals; enlarge with a Flip zoom |
| Buttons and links | Underline draws in; pills fill purple from left on hover |
| Next case | Opens like a home-page row on hover |
| Custom cursor (desktop only, optional) | A small dot that grows into "Open" over work rows and next-case links |

Rule: motion supports reading. Content is always readable within ~0.6s, nothing loops (except the hero scenes), and everything collapses to instant under reduced motion.

### Hero photo rule
The hero cutout wears all black, so scenes behind it are **never pure black**: they stay mid-tone or purple-tinted so the silhouette reads. Placeholder cutout made Nov 28 from Iago's photo (background removed); in the repo under `src/assets/hero/`. Replace with the real shoot later.

Reduced motion, mobile and Astro lifecycle rules are unchanged from v1: `gsap.matchMedia()`, no pinning under 768px, init on `astro:page-load`, clean up on `astro:before-swap`.

## Accessibility and performance
Unchanged: semantic HTML, skip link, visible focus ring (2px `--purple`), Lighthouse 95+, test at 375 / 768 / 1440px. Hero scene images must be compressed (AVIF/WebP) and preloaded one ahead.

## Changes from the high-fidelity round (Nov 28, evening)
- **Hero:** full screen, Iago centred. On scroll the hero stays pinned; the photo eases back (scale 1 → 0.82, down 120px), the name drifts up, everything fades, and the content sheet (36px top radius) glides over it.
- **Glide everywhere:** pinned background layers with content sliding over them is the site's signature feel (home hero, case-study header). Built with sticky positioning + Lenis + GSAP.
- **Work rows:** open with a smooth height and colour transition; the first row opens on its own when the section appears. Mini-visuals animate after the row opens (funnel bars grow in sequence, the hours bar shrinks, the SEO score counts 65 → 100). Tap to open on touch screens.
- **Timeline:** a sticky "What I learned at…" panel on the left updates per milestone while the meters fill; past milestones lit, future ones dimmed. Under ~860px it becomes a sticky bar above the list. The learned lines are drafts for Iago to rewrite in his own words.
- **Finale showcase:** full-width purple section, "End to end: business, tech and design." Three cards, then Focus: AI and product · Built for: product, AI implementation and automation roles.
- **Case study:** sticky header that eases back as the sheet slides over; the section menu tracks the scroll; the pipeline steps advance with scroll; results bars grow on entry; sections fade up. Mobile: the menu becomes a top progress bar, decisions become cards, steps stack.
- **Backlog:** the Sheni's website work becomes its own full case study (after the mockups).
- Responsive preview pages (`/preview/`) were built from the mockups for real-device review.

## Status
- Approved: design language, colour (1 + 2 mix), type, hero concept, work rows v2, timeline, case-study wireframe, sheet slide-over, motion all around.
- Next: high-fidelity mockups (home + Eurofest case study, desktop + mobile) → motion prototype → build.
- Build is on hold until the mockups are approved.
