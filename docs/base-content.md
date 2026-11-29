# Base content: Iago Salomon portfolio
Version 0.1, Nov 28, 2026. **Base content only.** It exists so the design and build have real structure and real-length copy to work with. Every case study gets refined in depth later.

## Rules for this file
- Facts come from `07_Portfolio_Case_Studies.md` and Iago. Never invent a number. Anything unknown is a visible `TODO:`.
- Copy has no em dashes.
- **Images:** use Unsplash for every image slot for now (Unsplash licence: free to use, attribution not required but appreciated). Download and self-host in `src/assets/` (don't hotlink), keep a credit list in `src/data/image-credits.ts`, and mark each one `placeholder: true`. Real screenshots and photos replace them later. Search terms are suggested per slot below.
- Every case study uses the full structure below, even where a section is short for now. Sections can grow later without redesigning the page.

---

## Sitemap
| Page | URL | Purpose |
|---|---|---|
| Home | `/` | Positioning, featured work, more work, story, contact |
| Case studies | `/work/<slug>` | One page per project, same template |
| About | `/about` | Engineer to product story, how I work, skills and tools |
| Resume | `/resume` | Web resume + PDF download |
| How this site was built | `/build` | The AI delivery pipeline case study (at launch) |

---

## Home page

### Hero
- **Label (mono):** `product + ai implementation`
- **Headline:** I connect business problems, people and tools, including AI, into systems that work.
- **Subline:** Sole technology lead at Sheni's Auto-Trend, a family-owned European car specialist in Calgary since 1987. Before that, four years building iOS apps for Itaú Unibanco and Johnson & Johnson.
- **Buttons:** View work · Download resume
- **Image slot:** none (type-led hero)

### Featured work (3 cards)
| Card | Metric | Mono label | Title | One-liner |
|---|---|---|---|---|
| 1 | 22 → 42 | `eurofest / 5 days` | Saving Eurofest | Registrations were stuck three weeks out. The data pointed to one design choice, and a one-day rebuild nearly doubled sign-ups. |
| 2 | 2–4h → 25m | `ai agents / weekly` | AI agents for a one-person tech team | Claude agents do the recurring checks and drafts, and every decision stays with me. |
| 3 | 65 → 100 | `seo score / site rebuild` | From ranking well to converting well | A new website, then data showing customers were converting somewhere else entirely. |

### More work (rows)
| Title | One line | Mono tag |
|---|---|---|
| A front door for a shop where requests got lost | Discovery with every role, an intake system and a working proof of concept, now on hold | `discovery / automation` |
| Moving a 1987 business to the cloud | Paperless, Microsoft 365, last server retired June 2026, hardened without disruption | `it / security` |
| Find your Tune | A tuning configurator: make, model, year and engine to stage and price | `ux / configurator` |
| Out-of-province inspections, automated | Turning a government PDF into a workflow the shop system can feed | `automation / in progress` |
| How this site was built | A human-in-the-loop AI delivery pipeline | `ai / claude code` |

### Engineer to product (short)
- 2019 to 2020 · Apple Developer Academy
- 2020 to 2022 · Itaú Unibanco: iOS, business banking app, led an SDK migration across teams
- 2022 to 2024 · CI&T at Johnson & Johnson: production iOS apps, point of contact across time zones
- 2024 to now · Sheni's Auto-Trend: everything tech, from IT to product
- Closing line: "The missing piece in my engineering years was product impact. Now that's the whole job."

### Contact
- Email: iago_salomon@hotmail.com (`TODO:` switch to hello@iagosalomon.com at launch)
- LinkedIn: https://www.linkedin.com/in/iagosalomon
- Resume PDF
- Footer: "Built with Claude Code. Read how →"

---

## Case study template (all studies)
1. **Header:** breadcrumb, title, one-line summary, headline metric
2. **Stat row:** 2 to 3 numbers
3. **Facts:** Role · When · Built in · Tools · Team
4. **Context**
5. **The problem** (and who it affected)
6. **What I found**
7. **Decisions and trade-offs** (table)
8. **What I built** (steps or diagram)
9. **Results**
10. **What I learned**
11. **What's next**
12. **Gallery / artifacts** (screenshots, diagrams)
13. **Next case study**

---

## 1. Saving Eurofest · `/work/eurofest`
- **Summary:** Registrations for the shop's annual European car show were stuck at 22 of the 70 needed, three weeks out. The data pointed to one design choice. I rebuilt the flow in a day and registrations reached 42 in five days.
- **Stats:** 22 → 42 registrations in 5 days · ~6% form completion before the rebuild · 1 day to rebuild
- **Facts:** Product owner, designer and builder · August 2026 · 1 day · Webflow, Tally, Airtable, Make, Stripe, Mailjet, Meta Ads · Solo, with the owner approving entries
- **Context:** Eighth annual show. 2025: 81 entries from 76 owners on WordPress. 2026: new stack on eurofest.net.
- **Problem:** Aug 19, 22 of 70 registrations, show on Sept 12, owner ready to cancel. Affected entrants, the owner, and whoever chased payments by hand.
- **Found:** 360 visits, 22 submissions, ~4 second average visit. The form asked people to pay before being approved for a judged show.
- **Decisions:** apply free, pay after approval · people decide, automation executes · one control screen in Airtable · build on existing tools · migrate existing payers first
- **Built:** free application → owner approves → Stripe invoice emailed → paid and confirmed → refunds by status change
- **Results:** 22 (Aug 19) → 29 (Aug 20) → 42 (Aug 24). Payments, confirmations and refunds run without chasing.
- **Learned:** look at drop-off before spending on ads · disagree, commit, come back with data · keep human decisions human
- **Next:** `TODO:` final registration count, did the show run on Sept 12, refunds processed automatically
- **Signature visuals:** pipeline diagram (draws on scroll), registration funnel (counts up)
- **Assets:** real: Tally analytics, Airtable board, Make scenario, eurofest.net before/after (`TODO:` collect) · Unsplash: "car show", "european classic car", "car meet night"

## 2. AI agents for a one-person tech team · `/work/ai-agents`
- **Summary:** I'm the only technology person at the shop. I built Claude agents that do the recurring research, checking and drafting, and leave every decision to me.
- **Stats:** weekly security check 2–4h → 20–30 min · content pipeline saves about a day a week · 4 agents in production
- **Facts:** Designer, builder and human in the loop · 2026 · Claude Projects, Claude Code, connectors, Search Console, GA4, Microsoft 365, Mailjet, Webflow · Solo
- **Context:** One job covering IT, security, website, SEO, ads, content, automation and e-commerce.
- **Problem:** Recurring work crowded out work that needs judgment.
- **Found:** `TODO:` what triggered building the first agent, and how much time the recurring work actually took
- **Decisions:** report only what's flagged · scoped access exception instead of weakening a rule · open-source tooling over a paid connector · human review on every output
- **Built:** security and infrastructure check · SEO system · content pipeline · review reply drafts (principles: people decide, agents prepare; least privilege; monthly review)
- **Results:** 2–4h → 20–30 min weekly on security · about a day saved on content · `TODO:` any SEO or review-reply numbers
- **Learned:** the value is processed information reaching the decider on schedule · clear standards make AI output reviewable · review agents like team members
- **Next:** `TODO:`
- **Assets:** real: a redacted weekly security report, agent flow diagram (`TODO:`) · Unsplash: "server room", "dashboard dark", "workflow desk night"

## 3. From ranking well to converting well · `/work/website-seo`
- **Summary:** I designed and built a new website for the shop, then used data to find where customers actually convert.
- **Stats:** 37% faster page loads · SEO score 65 → 100 · traffic +30% · leads +15%
- **Facts:** Product owner, designer, developer and analyst · 2025 to 2026 · Webflow, GA4, Tag Manager, Search Console, Google Ads, Business Profile, schema · Solo
- **Context:** European car specialist since 1987; old site slow, SEO score 65, no lead attribution.
- **Problem:** No way to see which makes or services leads came from.
- **Found:** the shop already ranked first in the map pack and organic results, but customers converted on the Business Profile, not the site. Bot traffic was distorting GA4.
- **Decisions:** attribute leads by make before spending more · focus ads on BMW, Mercedes-Benz, Audi · turn off the car-sales campaign · no weekend ads · pay for SEO tools only if they earn it · track lead source in the shop system
- **Built:** new Webflow site · nine make pages · structured data · lead attribution by make · paid search tied to leads
- **Results:** 37% faster · 65 → 100 · +30% traffic · +15% leads
- **Learned:** check the data before building the assumption · clean the data first · attribution turns arguments into decisions
- **Next:** monthly review · Business Profile, reviews, listings
- **Assets:** real: old vs new site, GA4 by make, Search Console (`TODO:`) · Unsplash: "bmw engine bay", "mechanic workshop", "audi detail"

## 4. A front door for a shop where requests got lost · `/work/intake-system`
- **Summary:** Requests reached the shop by phone, email, web form and Slack, and nobody owned them until a work order existed. I ran discovery, designed an intake system and shipped a working proof of concept. It's on hold until the owner commits, and that's part of the story.
- **Stats:** 4 roles interviewed · 4 intake channels unified · proof of concept working
- **Facts:** Product owner, designer and builder · October 2026 to present · Make, an LLM step, Trello, Slack, Microsoft 365 / Entra ID, Webflow forms
- **Sections:** use the full content in `07_Portfolio_Case_Studies.md` (problem, roles table, discovery, decisions, POC steps, where it stands, lessons)
- **`TODO:`** which model the AI step uses, what it extracts, how mistakes are caught
- **Assets:** Unsplash: "auto repair shop front desk", "mechanic phone", "kanban board"

## 5. Moving a 1987 business to the cloud · `/work/cloud-migration`
- **Summary:** I took the shop paperless, moved it from on-premise servers to Microsoft 365 and Entra ID, retired the last server in June 2026, and hardened the setup without disrupting a busy service business.
- **Stats:** last server retired June 2, 2026 · 13 devices hardened in phases · ~1,100 emails a month through a dedicated relay
- **Facts:** Sole IT lead · 2025 to June 2026, ongoing · Microsoft 365, Entra ID, Conditional Access, Intune, Defender for Business, Veeam
- **Sections:** use the content in `07_Portfolio_Case_Studies.md`. Security stays at the level of practice: no account names, devices or gaps.
- **`TODO:`** paperless numbers (processes, time or cost saved); credit-stuffing response, described generally
- **Assets:** Unsplash: "server rack", "paperwork stack", "cloud abstract dark"

## 6. Find your Tune · `/work/find-your-tune`
- **Summary:** A tuning configurator for the shop's performance work: pick make, model, year and engine, and see Stage 1, 2 and 3 options with pricing and a way to book.
- **Facts:** UX designer and builder · 2026 · Webflow · tagline "Performance is a family business"
- **Known:** inspired by a Brazilian tuning site's configurator; the shop tunes ECUs and transmissions in-house and has an AWD dyno
- **`TODO:`** current status (designed, built, live?), design process, screens, any results
- **Assets:** real: configurator screens (`TODO:`) · Unsplash: "dyno car", "turbo engine", "porsche rear"

## 7. Out-of-province inspections, automated · `/work/oop-inspections`
- **Summary:** Alberta out-of-province inspections need a government Record of Inspection form that can't live in the shop system. The plan: record the inspection in Protractor, then let a Make automation fill the PDF and email it back to print and sign.
- **Status:** in progress (template not built yet)
- **`TODO:`** how long the form takes by hand today, inspection volume, build status
- **Assets:** Unsplash: "car inspection", "clipboard mechanic"

## 8. How this site was built · `/build`
- **Summary:** I designed a human-in-the-loop AI delivery pipeline, then used it to ship this portfolio.
- **Source:** `docs/build-log.md` (decisions, times, agents run in parallel, moments Iago overruled Claude)
- **Written at launch.**

---

## About page (base)
- **Intro:** who I am in 2 to 3 sentences (reuse the hero subline, expanded)
- **How I work:** discovery first · data before opinions · people decide, automation executes · ship small, then improve
- **Skills and tools:** Product (discovery, roadmaps, requirements) · AI and automation (Claude, Claude Code, MCP, Make, Airtable) · Web and data (Webflow, Astro, GA4, GTM, SEO) · Engineering (Swift, iOS, Git, Jira) · IT (Microsoft 365, Entra ID, Intune, Defender)
- **Education:** BSc Computer Science (Mackenzie University) · Interactive Design Diploma, UX (SAIT) · Apple Developer Academy · AI Fluency (Anthropic)
- **Languages:** English, Portuguese (native), Spanish (intermediate)
- **Image slot:** portrait (`TODO:` real photo; no placeholder of a person)
