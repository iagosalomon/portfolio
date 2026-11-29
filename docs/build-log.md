# Build log

Source for the "how I built this" case study. One entry per session.

## 2026-11-28, Phase 0: setup and placeholder

- **Started:** 3:46 pm MT
- **Ended:** 6:30 pm MT (provisional). TODO: confirm the real end time when the session ends.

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
- None this session.
