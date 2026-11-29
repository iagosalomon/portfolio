# Iago Salomon portfolio

Personal portfolio for Iago Salomon at iagosalomon.com. The site is also its own case study: a human-in-the-loop AI delivery pipeline, where Iago is the product owner and Claude does research, code, deployment and first drafts.

## Who decides
- Iago owns goals, scope, design direction and every final call.
- Never push to production, buy anything, change account settings or delete files without Iago's explicit OK in chat.
- Every change ships to a Vercel preview URL first. Production only after Iago approves the preview.
- Before any non-trivial change, state the plan in a few lines and wait for an OK.

## Stack
- Astro (static output), GSAP + ScrollTrigger for motion, Lenis for smooth scroll
- Plain CSS with custom properties (design tokens); no CSS framework unless agreed
- Content in Astro content collections: one Markdown/MDX file per case study in `src/content/case-studies/`
- Hosting: Vercel (Hobby). GitHub repo `iagosalomon/portfolio` is the single source of truth

## Structure
- `/` home: hero with positioning line, 3 featured case studies, short "engineer to product" story, contact, resume download
- `/work/<slug>` one page per case study
- `/build` how this site was built (added at launch)

## Case study shape
Every case study follows the same order:
1. One line + one headline number at the top (recruiters skim)
2. Context
3. The problem and who it affected
4. What I found
5. Decisions and trade-offs (table)
6. What I built
7. Results (numbers)
8. What I learned
9. What's next

## Content rules
- Sheni's Auto-Trend has approved publishing its projects, numbers and screenshots.
- Security work stays at the level of practice: never name accounts, devices or which gaps were open.
- People at the shop are named by role ("the owner", "a service advisor") unless they agreed to be named.
- Never invent numbers. If a figure is missing, leave a visible `TODO:` and list it in the session summary.
- Never use the em dash character in site copy. Use commas, periods or colons.
- Plain, confident, specific language. No buzzwords.

## Design and motion rules
- Target feel: minimal and smooth (clean type, text reveals, page transitions), plus one or two signature moments.
- Every animation explains something. Nothing slows the read.
- Respect `prefers-reduced-motion`: all motion must have a no-motion fallback.
- Mobile first. Test at 375px, 768px and 1440px.
- Accessibility: semantic HTML, visible focus states, WCAG AA contrast, alt text on every image.
- Performance budget: Lighthouse 95+ on performance, accessibility, best practices and SEO. Keep JS small; lazy-load heavy effects.
- Design tokens (fonts, colours, spacing) live in one file; don't hard-code values in components.

## Build log
- `docs/build-log.md` is the source for the "how I built this" case study.
- At the end of every session, append: date, start and end time, what was done, decisions and why, anything Iago overruled, and any work run in parallel by agents.

## Agents
- Use subagents for parallel work when it saves time: research, content drafts, scaffolding, review.
- The QA reviewer is a fresh agent that hasn't seen the build, reviewing like a recruiter on a phone.

## Commands
- `npm run dev` local dev server
- `npm run build` production build
- `npm run preview` preview the build locally

## Git and deploy workflow
- Phase 0 (placeholder only) was pushed straight to `main`. That was a one-time exception.
- From Phase 1 on, every change goes on its own branch (`phase-1-...`, `fix-...`). Pushing the branch makes Vercel create a preview URL.
- Nothing merges to `main` without Iago's approval of the preview, in chat.
- Never push to `main` directly after Phase 0.
