# Build log

Source for the "how I built this" case study. One entry per session.

## 2026-11-28, Phase 0: setup and placeholder

- **Started:** 3:46 pm MT
- **Ended:** 7:50 pm MT (session end, confirmed by Iago).

### What was done
- Read CLAUDE.md, wrote a Phase 0 plan, and waited for Iago's OK before changing anything.
- Installed Node with Homebrew (v26.13.1, npm 11.20.0).
- Scaffolded an Astro minimal template (static output) into the repo, keeping CLAUDE.md and .git. Added GSAP and Lenis as dependencies. They are not wired into any page yet.
- Created `src/styles/tokens.css` as the single file for design tokens. The placeholder page reads from it.
- Built a placeholder home page: semantic HTML, visible focus state, no motion, no em dashes.
- Added a "Git and deploy workflow" section to CLAUDE.md.
- Committed and pushed to `main` on GitHub (`iagosalomon/portfolio`).
- Created the Vercel project `portfolio` (Hobby), linked to `iagosalomon/portfolio`, and deployed the placeholder. The build passed (READY in about 9 seconds).
- Preview URL: https://portfolio-824uier81-iago-salomon-portfolio.vercel.app (alias: https://portfolio-iago-salomon-portfolio.vercel.app). Both sit behind Vercel login (team default deployment protection), so only a signed-in team member can open them.

### Setup hiccups
1. Claude Code was installed but needed a PATH fix before it ran.
2. Node.js was not installed. `node` was not on the PATH and no version manager was present, so the Astro scaffold could not run. Claude stopped, asked, and Iago chose to install Node with Homebrew.
3. Vercel setup needed two approvals before the project could be created: the Vercel MCP connection had to be authorized for the team, and the Vercel GitHub integration had to be installed. Iago did both. He granted the GitHub app access to all repos instead of only this one. TODO: Iago to decide whether to narrow it to `iagosalomon/portfolio`.

### Decisions and why
- **Install Node with Homebrew** (over fnm/nvm or a manual install): fastest path, and Iago chose it. Homebrew installed the current release (26.x), not LTS. Worth revisiting if a pinned version matters.
- **Scaffold in a scratch folder, then copy in:** the repo was not empty, and this keeps CLAUDE.md and .git untouched.
- **Vercel through the MCP tools, no CLI:** fewer local installs, per Iago.
- **First deploy came from `main`, so Vercel marked it as a production deployment**, even though the tool called it a preview. It is only the placeholder and has no custom domain. Real previews start in Phase 1, when each change goes on its own branch.
- **Left Vercel's default deployment protection on:** turning it off is an account setting, so it needs Iago's OK.
- **Phase 0 pushed straight to `main`:** it is only a placeholder. From Phase 1 on, every change goes on its own branch and nothing merges without Iago's approval of the preview.

### Overruled by Iago
- Nothing overruled. Iago answered the plan's open questions (push to main, Vercel project approved, provisional end time) and chose Node option 1.

### Parallel agents
- 6:16 pm, first parallel run: 2 research agents (here) + Claude Code building (Mac).
- That is three AI workstreams running at once while Iago directs. This is the core of the case study.
- What the 2 research agents did and found is recorded in the Phase 1 entry below.

## 2026-11-28, Phase 1: design direction

- **Start and end time:** same session as Phase 0, 3:46 pm to 7:50 pm MT.

### What was done
- Two research agents ran in parallel while Claude built Phase 0 (see the 6:16 pm entry above).
- Iago reviewed a moodboard and picked variant 2, purple-tinted black.
- Iago added `docs/design-spec.md` with the approved direction: colour tokens, type, spacing, page layouts, motion patterns, two signature moments, and a six-step build order for Phase 2a.
- The spec was committed on its own branch, `phase-1-design`, instead of `main`, following the new workflow in CLAUDE.md.

### Decisions and why
- **Purple-tinted black (variant 2):** chosen by Iago. Purple works as a highlighter, so it only marks numbers, labels, links, focus states and the diagrams.
- **Anti-goals set in the spec:** no neon, glows, gradients, glassmorphism or particle backgrounds. The reason given: they push the look toward crypto or gaming.

### Overruled by Iago
- Iago saw 3 purple variants and picked variant 2 (purple-tinted black) over Claude's recommendation, variant 1.

### Parallel agents
Phase 1 research, 6:16 to 6:21 pm, two agents run from the Claude.ai chat, in parallel with Phase 0 here:
- Agent A (homepage references): reviewed 14 portfolios (Awwwards, Codrops, PM/product designer sites, e.g. Joffrey Spitzer, Gabriel Contassot, Simon Pan, David Paulsson). Grouped into 3 directions: editorial light, dark technical, warm minimal. About 63 tool calls, 4.7 min.
- Agent B (case-study pages + motion): reviewed 10 case-study pages (Stripe, Notion, Linear, Retool customer stories and studio sites) and 13 motion techniques with sources. Key finding: none of the customer-story pages animate their numbers or draw their diagrams, which is our opening for the signature moments. Confirmed GSAP is free, including SplitText and DrawSVG. About 68 tool calls, 4.4 min.
- Claude turned both into a moodboard (3 directions + a hybrid). Iago liked purple and black, saw 3 purple variants, and picked variant 2 (purple-tinted black) over Claude's recommendation (variant 1).

### Housekeeping
- The spec was first saved at the repo root as `design-spec.md`. Claude moved it to `docs/design-spec.md`, where Iago said it would be.

## 2026-11-28, Phase 2a step 1: foundation (branch `phase-2a-foundation`)

- Planned first, waited for Iago's OK, then built: tokens from the spec, self-hosted fonts (Geist, Instrument Serif, JetBrains Mono via `@fontsource`), base layout, sticky nav, footer, and a placeholder home page.
- Iago's answers to the plan: create placeholder pages for links that do not exist yet (`/resume`, `/build`), and show contact details as visible `TODO:` text for now.
- Checks run by Claude: build passes; contrast computed for every text and background pair (lowest is 4.66:1 for `--bg` on `--accent-strong`, all AA); viewed at 375px and 1440px.
- Caught in review: the nav was too wide at 375px, so mobile nav type and gaps were tightened.
- Iago reviewed the preview on desktop, phone and keyboard and approved it. This covers the checks Claude could not run itself (real phone, keyboard walkthrough). No changes requested.
- Iago supplied the real email and LinkedIn URL, which replaced the `TODO:` placeholders in the footer. The email is now a `mailto:` link. Click to copy comes with the home page in step 2.
- Approved merges, in order: `phase-1-design`, then `phase-2a-foundation`, into `main`. This is the first time the branch-then-approve workflow ran start to finish.
- TODO: 768px was never viewed by Claude. Covered only if Iago's desktop and phone review included a tablet width.

## 2026-11-28, Phase 1 content step (branch `phase-1-content`)

- **Paused the build after step 1.** The plan went from the design spec straight to building, and the content step was skipped. Iago caught it. When Claude planned step 2 (home page with real draft content), it had no real content to work from and had to ask Iago for the featured projects, numbers and timeline facts.
- **Decision:** hold all build work and go back to content first. Iago wrote `docs/base-content.md` (version 0.1): sitemap, home copy, the 13-part case-study template, base content for 8 case studies, and the About page.
- Nothing was built or merged during the pause. Step 2 stays unplanned until Iago approves the content.
- Step 1 (foundation) was already approved and merged before the pause. See the Phase 2a step 1 entry.

### Lesson for the case study
- A design spec is not content. The pipeline needs a content step between design and build, or the build runs ahead of what the site has to say. Iago, as product owner, caught what Claude's plan did not.

### Notes from Claude
- The content file was first saved at the repo root. Claude moved it to `docs/base-content.md`, the same slip as with the design spec.
- The file refers to `07_Portfolio_Case_Studies.md` as a source. That file is not in the repo, so Claude has not read it.
- The file lists open `TODO:` items for facts Iago still has to supply (final Eurofest count, agent time data, paperless numbers, Find your Tune status, and more).

## 2026-11-28, Vercel Authentication change (account setting)

- **Approved by Iago:** turn off Vercel Authentication so the production URL is public.
- **Before:** Vercel Authentication covered all deployments except custom domains, so the `.vercel.app` production URL asked for a Vercel login.
- **Change made by Claude (Vercel MCP):** set protection scope to previews only. Not turned off completely.
- **After, verified with curl:** `https://portfolio-iago-salomon-portfolio.vercel.app` and `/resume` return 200 with no login, and the page serves the current `main` build (title and footer email present). A branch preview URL (`portfolio-git-phase-1-content-...`) still returns 302 to Vercel login.
- **Why previews only:** Iago's goal was a public production URL. Previews hold unreleased work and the workflow has Iago review them while signed in, so they stay protected. Claude chose the narrower setting and told Iago. TODO: Iago to say if previews should be public too.
- **What is now public:** the Phase 2a step 1 foundation (nav, footer, placeholder home, `/resume` and `/build` placeholder pages) with Iago's email and LinkedIn in the footer.

## 2026-11-28, Content prototype (branch `phase-1-content`)

**This is a content prototype, not the final design.** It exists to see the real copy and structure on a real page. The layouts are simple on purpose and are meant to be replaced.

- Planned first, waited for Iago's OK ("aprovec"), then built from `docs/base-content.md`.
- **Home (`/`):** hero, 3 featured cards, More work list, engineer-to-product timeline, contact (footer).
- **Eurofest case study (`/work/eurofest`):** the full 13-part template, written from the base content with no added facts. Case studies are stored in an Astro content collection (`src/content/case-studies/`), with a template page at `src/pages/work/[slug].astro`, so the content structure should outlive the prototype layout.
- **Kept out on purpose:** animation, GSAP and Lenis, Unsplash images, click-to-copy email.
- A slim banner on every page says "Content prototype. Not the final design." It is removed when the real design lands.
- Only Eurofest has a case-study page. The other cards and rows show "draft pending" (cards) or plain text (rows) so nothing 404s.
- **Visible TODOs on the pages (7 distinct items):** the trade-off for each of the 5 Eurofest decisions (the base content gives decisions but no trade-offs), 3 "What's next" items (final registration count, whether the show ran Sept 12, refunds processed automatically), 4 gallery assets (Tally analytics, Airtable board, Make scenario, eurofest.net before and after), and the email switch to hello@iagosalomon.com at launch.
- Checks by Claude: build passes; no em dashes in src; screenshots reviewed at 375, 768 and 1440px for the home page and the Eurofest page (Eurofest at 768 viewed in full; the 375 and 1440 Eurofest shots were taken but not individually inspected). Not run: Lighthouse, keyboard walkthrough.
- Flagged by Claude: the AI agents card says "2–4h → 25m", but the same base content says "20–30 min" for the weekly security check. The card was copied as written. TODO: Iago to pick one figure.
- TODO: Iago to review the preview and approve. After approval, merge `phase-1-content` into `main` (this also brings the base content file and earlier log entries) and confirm the production URL.

### Prototype pushed to production
- Iago said "push this to production url". Claude merged `phase-1-content` into `main` (`27f8bec`, no-ff), built locally, and pushed. Vercel deployed it as production.
- Verified with curl: `https://portfolio-iago-salomon-portfolio.vercel.app` and `/work/eurofest` return 200, and the home page shows the prototype banner and the hero line.
- Iago's instruction came before an explicit "preview approved" and before answering the open "2–4h vs 20–30 min" question. Claude treated the instruction as the approval and shipped. The unresolved figure is therefore public as written. TODO: Iago to pick one.
- Public now: the content prototype with its visible `TODO:` items and the "Content prototype. Not the final design." banner.

## 2026-11-28, Design spec v2 replaces v1 (branch `phase-1-content`)

- **Iago rejected spec v1.** v1 (purple-tinted black, lavender text, mono labels) read like a code editor, not a website.
- **What changed:** Iago prototyped the hero, the work rows and the timeline in chat, and the direction moved to **electric purple on black for the home page and editorial light for case studies**. Case-study pages get a dark header and a light body. Mono is retired, Inter Tight replaces Geist, and Instrument Serif stays for numbers.
- **New spec:** `docs/design-spec.md` is now v2 (Iago supplied the file). v1 is still in git history at commit `c61ac6a`.
- **Design language in v2:** "loud voice, quiet details". The hero, the work selector rows and the timeline finale are loud. Everything else is quiet. Numbers are the loudest text on any page that has them.
- **Overruled by Iago:** Claude's v1 direction as built. This is the second time the design direction came from Iago's judgment over a draft Claude helped produce (the first was picking variant 2 over Claude's recommendation).
- **Build stays on hold.** Per the spec, the next steps are a case-study wireframe, high-fidelity mockups, a motion prototype, then the build.
- **Public site is out of date:** production still shows the v1 foundation (Geist, mono, lavender on black) plus the content prototype. It is labelled "Content prototype. Not the final design."

### Claude's review of v2 (not yet discussed with Iago)
- Contrast computed for the new pairs: white on `--purple` 5.7:1, `--purple-light` on black 7.27:1, `--purple-deep` on paper 6.31:1, grey on black 12.71:1, grey on paper 7.87:1. All pass AA. The spec's "about 6:1" and "about 6.5:1" are close.
- **Possible problem:** the focus ring is 2px `--purple`, but the open work row is a solid `--purple` field. A purple ring on a purple field would be invisible. TODO: Iago to pick a ring colour for that case (for example white).
- The spec says reduced motion, mobile and Astro lifecycle rules are "unchanged from v1". Those details now only exist in git history, not in the current file. TODO: decide whether to restate them in v2 so the file stands alone.
- Open `TODO:` items inside v2: hero scene words, photo shoot, timeline years (Brazil to Calgary move, Sheni's start year), case-study wireframe.

## 2026-11-28, Design session: spec v2.1 and the hero placeholder (branch `phase-1-content`)

**Session:** 3:46 pm to 7:50 pm MT. This entry sums up tonight's design work. It supersedes the earlier "Design spec v2" entry, which covered the first version of the new direction.

### What happened
- **Iago rejected spec v1** because it read like a code editor, not a website. The direction moved to **electric purple on black for the home page and editorial light for case studies**.
- **Designed and prototyped in chat:** the hero (Iago stays fixed while scenes cycle behind him by ability), work rows that expand with a live mini-visual, a timeline with skill meters, the case-study wireframe, and the sheet slide-over effect.
- **Spec v2.1 approved** (`docs/design-spec.md`). It adds the approved case-study wireframe, the sheet slide-over, a "motion all around" table, and a hero photo rule (scenes behind the all-black cutout are never pure black).
- **Placeholder hero cutout** made from Iago's photo (background removed). It is committed at `src/assets/hero/me-placeholder.png` (476 x 1361 PNG, about 630 KB). **It is a placeholder.** The real photo shoot replaces it later. TODO: compress to AVIF or WebP when the hero is built, per the spec's performance rule.

### Iago's calls tonight
- Caught that we skipped the content step, and sent the build back to content first.
- Rejected the IDE look.
- Picked the 1 + 2 colour mix (dark and electric for home and case-study headers, light and editorial for case-study bodies).
- Asked for the sheet slide-over effect and for motion in every section.

### Decisions and why
- **Build stays on hold** until the high-fidelity mockups (home and Eurofest case study, desktop and mobile) are approved. After that: motion prototype, then build.
- **Nothing merged.** Everything here sits on `phase-1-content`.

### Housekeeping (Claude)
- The v2.1 spec was saved over `astro.config.mjs` instead of `docs/design-spec.md`, which replaced the Astro config with the spec text. Claude moved the spec into `docs/design-spec.md` and restored `astro.config.mjs` from git. The build passes again. The photo was saved as `src/assets/me_cutout_trim.png` and moved to `src/assets/hero/me-placeholder.png`.
- The spec's title line still reads "Design spec v2" even though Iago calls it v2.1. Claude left Iago's file as written. TODO: Iago to relabel it if wanted.
- Still open from the earlier review: the focus ring is `--purple` and the open work row is a `--purple` field, so the ring would be invisible there. v2.1 does not change this.
- The public site still shows the v1 look with the content prototype banner. Build is on hold, so it stays that way for now.

## 2026-11-28, High-fidelity mockups and the design preview (branch `preview-v1`)

**Session end: 7:50 pm MT.**

### What happened
- **High-fidelity mockups** were made on a design canvas and iterated live with Iago. What the round produced:
  - A full-screen hero that animates out on scroll.
  - Content gliding over pinned layers, which is now the site's signature feel.
  - Animated previews inside the work rows.
  - A sticky "What I learned" panel in the timeline.
  - A "Why I do this" story section in Iago's own words.
  - An end-to-end showcase section.
  - A scroll-tracking menu on the case-study page.
- **Spec v2.2** (`docs/design-spec.md`) records these changes in a new section, "Changes from the high-fidelity round".
- **Responsive preview pages** were built from the approved mockups so Iago could review on a real phone and collect feedback from a reviewer. They live in `public/preview/` (`index.html`, `eurofest.html`, `hero-me.webp`).
- **These are standalone static pages, not the Astro build.** Claude did not write or edit them. Claude committed them as supplied. Both pages carry `noindex`, and the Astro home page at `/` is unchanged.

### Process
- Plan shown first, Iago approved ("ok"). The preview URL goes to Iago before anything merges. Merging `preview-v1` and `phase-1-content` into `main` waits for Iago's approval of the preview.

### Notes from Claude
- The preview pages load Inter Tight and Instrument Serif from Google Fonts. The real build must self-host them, per the spec. TODO: self-host fonts in the Astro build.
- The spec's title line still reads "Design spec v2" while the content is v2.2. TODO: Iago to relabel if wanted.
- After the merge, the public site shows two designs: the v1-look prototype at `/` and the new design at `/preview/`. This is temporary.

### Backlog
- Make the Sheni's website work its own full case study (after the mockups).

## 2026-11-28, Preview v1.1 from Iago's phone review (branch `preview-v1`)

- **Source:** Iago reviewed the live preview pages on his own phone and replaced `public/preview/index.html` and `public/preview/eurofest.html` with **v1.1**.
- **What changed in v1.1** (per Iago):
  - Mobile hero fix.
  - On mobile, work rows open on scroll.
  - On mobile, the step text sits inside the steps.
  - Lenis smooth scroll and eased motion.
- **Claude did not write or edit the preview files.** Claude committed them as supplied. Both still carry `noindex`, contain no em dashes, and keep the `prefers-reduced-motion` guard around Lenis (checked by reading the code, not by running it).
- **Process:** committed on `preview-v1` and pushed so Vercel builds a preview. The merge into `main` waits for Iago's approval of that preview.
- **Note from Claude:** v1.1 loads Lenis from `unpkg.com` (`lenis@1`, not pinned to an exact version), and it is a third-party script on a public page. Fine for a noindexed preview. TODO: in the Astro build, use the `lenis` npm package (already installed) and self-host fonts.
