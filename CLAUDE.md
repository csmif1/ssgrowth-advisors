# Start & Scale

## What This Is

Website and digital presence for Start & Scale, an operator-led growth, operations and technology advisory practice founded by Chris Smith (see Positioning below). This site is both a lead generation tool and a proof of concept — it should demonstrate through its own execution what great looks like: performance, SEO, design, accessibility, code quality. Every technical detail is part of the pitch.

- **Domain:** ssgrowthadvisors.com (registered at Bluehost, DNS pointed to Vercel)
- **Stack:** Astro + Tailwind CSS
- **Hosting:** Vercel (free tier)
- **Deploy:** GitHub auto-deploy via github.com/csmif1/ssgrowth-advisors
- **CTA:** Calendly scheduling link + contact form (both on every page)

---

## Positioning (Current — Write to This)

Updated December 2026. This replaces the earlier "Operating Partners" / five-practice positioning.

- **What we are:** an operator-led growth, operations and technology advisory practice that works alongside founders, business owners and leadership teams. Home title: "Start & Scale | Growth, Operations & AI Advisory". Chris's title stays "Founder & Operating Partner".
- **Home hero:** H1 "Built for what's next." Sub: "We work alongside founders, business owners and leadership teams to grow revenue, improve operations and put AI and technology to work." Line: "Commercial leadership. Operating experience. Hands-on implementation."
- **Not an AI agency.** AI is central to what we can do, but the pitch is that we understand how businesses operate and where technology helps with a specific problem.
- **What we do in an engagement:** we advise, build and hand off. Never promise to run, monitor or operate a client's systems. No uptime, on-call or managed-services language.
- **Three practices, in this order:** Revenue & Growth, Operations & Systems, AI & Technology. Names, order and capabilities live in `src/data/practices.ts`. Brand, communications and investor readiness sit inside Revenue & Growth.
- **Nonprofit Growth & Operations** is a dedicated industry offering at `/nonprofits` that draws on all three practices. It is not a fourth practice, and the firm is not a nonprofit consultancy. Three engagement models: Assess, Implement, Partner.
- **No pricing anywhere on the site.**
- **Stages:** 0→1, 1→10, 10→50 and 50+ by annual revenue (annual budget for nonprofits). They live in the "Where we meet you" section on Home (`src/components/StagesSection.astro`, right after the company list and before "What we do") and in the contact form's stage picker (`/contact?stage=10-50` pre-selects one). Chris asked for this section to stay (December 2026). Heading: "What got you here won't take you there." Intro: "Every stage of growth needs a new playbook. Pick yours and tell us what you're working on." The stage lines speak to "you" and never say "founder", so they also read for business owners and nonprofit leaders. Never bring back "from pre-revenue to over $1B in ARR": it is not a verified figure. The assessment link lives in this section. Site wording: "Every one of our engagements is scoped based on your organization's goals." Stage data lives in `src/data/stages.ts`.
- **Keep every example short** (Chris, December 2026): a stat or status, a one-paragraph Challenge, one list, headed "What we built" (ventures), "What Chris built and runs" (TESF) or "How we helped" (client work) and at most one small closing line. No separate Approach and Outcomes sections, and never two lists that repeat each other.
- **Label every example.** Each piece of work shown is one of: Start & Scale client engagement, Founder-led venture, Prior operating experience, Executive operating experience. Labels live in `src/data/site.ts` (`workTypes`).
- **Attribute every metric.** WeWork, CloudKitchens, Allwhere and Apple numbers are Chris's results in prior roles, with the teams he led. Name the company and role each time. Never present them as Start & Scale client results or as "our team" results.
- **Dollar figures (confirmed by Chris, December 2026):** only three are verified: WeWork regional ARR scaled from $20M to $120M; Apple $7M over 12 quarters, which is Chris's individual result (top 1% globally), not the team's; and $5M in new business pipeline at Opensignal. Never publish an enterprise deal-value figure ($70M+, $100M+ or any other).
- **Non-dollar numbers (all confirmed by Chris, December 2026):** 42-person team, 9 markets and 120%+ of plan at CloudKitchens; 21 locations and 7 market launches at WeWork; 50% of company revenue at Allwhere.
- **"16 markets"** is a combined total across Chris's WeWork (7) and CloudKitchens (9) roles. Always label it that way.
- **Voice:** first-person singular for Chris's own experience (the About founder intro). First-person plural for Start & Scale and for work done with collaborators. Don't imply a large permanent team.
- **"We" or "Chris" (Chris, December 2026):** say "we" when Start & Scale or one of its ventures is the subject: client work, TrustFlow360, the Off-Grid venture, capabilities. Say "Chris" when the work belongs to him personally: his prior roles and their results (WeWork, CloudKitchens, Opensignal, Allwhere, Apple), his TESF role, and his background ("Chris Smith, our founder, developed the platform. His background is in sales and operations, not software engineering.").
- **Experience list:** nine companies in one combined list, in this order: Apple, JPMorgan Chase, WeWork, CloudKitchens, Opensignal, Blitzy, Allwhere, Barkbus, TESF. Never split it by person. Heading: "Experience Behind Start & Scale". One line under it: "Companies where our advisory team has worked. Not a client list." Shown as text only, never logos (Apple's trademark guidelines bar its logo on websites without a written license). Data lives in `src/data/experience.ts`.
- **Chris's own roles** (his About timeline and founder introduction): Apple, WeWork, CloudKitchens, Opensignal, Allwhere and TESF, plus TrustFlow360 as "Founder". The other three companies belong to advising partners and never appear in his timeline. "Some engagements include other advisors" is the wording; don't imply a permanent team.
- **CTA language:** "Let's talk", "Schedule a discovery conversation", "See our work", "Explore our services", "Read our insights" (`src/data/site.ts`).
- **Never on the site:** OpenWorks; technology-partner claims (OpenAI, Anthropic, Salesforce or others); testimonials (none are authorized); career-transition plans or the reasons for a site update.

### Keep the site short (Chris, December 2026)

The site got content heavy because the same material repeated across pages. These three rules stop it growing back. Cut and consolidate before adding.

- **R1. Tell each story once.** TrustFlow360, the TESF experience, Community Nonprofit and Off-Grid get their full telling on `/case-studies` only. Everywhere else: the category label, one sentence, one link.
- **R2. One disclaimer per page at most.** The category labels stay on every example and do the work. Don't repeat sentences such as "not a Start & Scale client", "not a client result" or "labeled so you know which is which". The single notes are: Home and About, "Not a client list." under the company list; `/case-studies`, the closing line of the TESF piece.
- **R3. Capability bullets live on `/services` and `/nonprofits` only.** Home's practice cards and nonprofit band carry no bullets (`NonprofitBand` shows them only with `showCapabilities`).
- Don't add intro sentences above card grids or above the featured article.
- **Less is more.** Closing CTA bodies are one short line ("30 minutes. No pitch, no pressure."). The footer line is "Operator-led growth, operations and AI advisory." Practice cards on Home use the one-line `summary` and Services uses the one-sentence `lead` from `src/data/practices.ts`; never show both together. Prefer direct verbs ("Build", "Find", "Rank") over "Helping businesses…".
- **About timeline heading:** "Track record" (not "Chris's operating roles"). Links to it read "See Chris's track record".
- **About H1:** "We've operated inside companies most people only read about." Chris found "An advisory practice led by an operator" flat. "Operated inside" is the honest verb; never "built" those companies.
- Approximate visible word counts to stay near: Home 560, About 560, Services 415, AI 410, Nonprofits 425, Our Work 590.

### TrustFlow360 (facts as of December 2, 2026)

- Named on the site. Lawgentic is a former name and never appears.
- A founder-led legal technology venture. Chris developed the platform using AI-assisted software development. He is not a career software engineer; never describe him as an engineer.
- Status wording: "Platform developed; initial client onboarding underway."
- The initial client is an established trust administration firm managing approximately 800 matters. Never name the firm. Never imply the platform has processed those matters, that onboarding is complete, that more than one firm uses it, or that there are measured outcomes or a testimonial.
- **Never publish an Edge Function count** or any other number that changes as the platform develops. Use durable descriptions: full-stack application, serverless backend, database and business logic, role-based access controls, document processing, workflow automation, third-party integrations.

### TESF

- Chris is Chief Advancement Officer of the Thomas E. Smith Foundation. The work is shown as "Nonprofit Technology & Operating Experience" under the label "Executive operating experience".
- **Don't write "current role" or "current executive role"** (Chris, December 2026). Attribute the work to him as Chief Advancement Officer and lead with what he built and the scale: 26+ states on one system, donor data centralized into a single CRM, first digital fundraising campaigns with end-to-end tracking. Section heading: "What Chris built and runs".
- **State count is "more than 26 states"** ("26+ states, one system" as the stat). Never 29.
- **Salesforce wording:** Chris did not build the instance from scratch. Always: "Led the Salesforce NPSP implementation with an implementation partner, and now runs and extends it in-house." Never say he built it, and never name the partner.
- **No description of the foundation's past internal state** (no "spreadsheets and inboxes", no "by hand"). Challenge wording: "As the foundation's programs grew across the country, it needed one system for donor data, fundraising and communications, and the processes to run them."
- **Claude Enterprise:** "Claude Enterprise deployed across the team, including workspace setup and integrations with the foundation's existing tools." Highlight: "One connected stack across Microsoft 365, Google Workspace, Salesforce and Notion."
- Named tools are fine as facts: Salesforce NPSP, Marketing Cloud, GA4, Givebutter, Claude Enterprise, Microsoft 365, Google Workspace, Notion.
- TESF is not a Start & Scale client, endorser or testimonial source. Don't write anything that implies his tenure is over. Its systems and data belong to the foundation. No donor data, internal financials or confidential detail.

---

## Site Structure

Nav order: About, Services, AI & Technology, Nonprofits, Our Work, Insights, Contact. Resources is in the footer. URLs never change when a label does.

1. **Home** (`/`) — Hero, Experience Behind Start & Scale (intro, attributed results, employer list), Where we meet you (stages), three practices, nonprofit offering, selected work, featured insight, CTA
2. **About** (`/about`) — Founder introduction in Chris's first person, his operating roles with attributed results, the employer showcase, why work with us
3. **Services** (`/services`) — The three practices with capabilities, then the nonprofit offering. Old anchors (`#revenue-gtm`, `#brand-communications`, `#operations-systems`, `#fundraising`, `#ai-technology`) still resolve.
4. **AI & Technology** (`/ai`) — Dedicated landing page for the practice
5. **Nonprofits** (`/nonprofits`) — Dedicated landing page for Nonprofit Growth & Operations: capabilities, the three engagement models, relevant experience. No separate approach section
6. **Our Work** (`/case-studies`) — "Selected Work & Operating Experience". Every example carries its label.
7. **Insights** (`/blog`) — Thought leadership. "AI Favors the Expert" is featured on Home and `/ai`.
8. **Resources** (`/resources`) — Growth Readiness Assessment
9. **Contact** (`/contact`) — Calendly embed + contact form

---

## Who Chris Is (Source Material for All Content)

The positioning is three-layered: Chris has scaled revenue inside disruptive, founder-led companies under polarizing executive leadership. He's done it at the operational level (building teams, creating systems, launching and scaling new products and markets) AND the strategic level (advising founders and exec teams on GTM, org design, and growth architecture). And he can actually build the technology — not just advise on it.

### Career Arc

- **WeWork** (5.5 years) — Early employee, promoted 4x across operations and sales leadership during expansion from 10 to 800+ locations globally. Roles: Community Manager → Boston City Lead → Head of Sales (US East) → Regional Sales Director (NE US & Canada). Scaled regional ARR $20M→$120M in 24 months across 21 locations. Led 7 market launches. Top performer globally 4 consecutive years. Lived through hypergrowth AND the restructuring/layoffs — year over year during tenure.
- **CloudKitchens** (under Travis Kalanick) — Deployed by COO to stand up Northeast business unit. Built 9 markets, recruited 42-person org (AEs, SDRs, CSMs — full revenue system) in 8 months. 120%+ of plan. 40% faster time-to-revenue vs other regions. Built the market launch playbook, tech stack, and CS workflows from zero.
- **Apple Retail** — Team Lead for 15 Business Specialists in Apple's highest-grossing store. 175 SMB/enterprise clients. $7M over 12 quarters as an individual result, top 1% globally: 140% (2011), 164% (2012), 131% (2013).
- **Allwhere** — Head of Sales & Partnerships at stealth-stage launch. Built GTM strategy. 50% of company revenue in 6 months. 210% of plan. 35% of new logos. Impacted by failed Series A.
- **TESF** — Chief Advancement Officer (W2, full-time). Leads operations, fundraising, and technology modernization for national 501(c)(3) with programs in more than 26 states. Co-founded in 2009. Led the Salesforce NPSP implementation with an implementation partner, and now runs and extends it in-house.
- **Opensignal** (Boston, MA · 2023–2024) — Senior Director of Business Development. Ran full-cycle sales of network intelligence analytics to C-level stakeholders at Tier 2 telecom providers, generating $5M in new business pipeline, and worked with the C-suite to align Marketing, Product and Client Services on GTM strategy.

### What Makes Chris Different From Other Consultants

1. **He's been inside the chaos, not advising from outside it.** WeWork under Adam Neumann. CloudKitchens under Travis Kalanick. Apple under Steve Jobs. He knows what hypergrowth actually feels like — the broken systems, the impossible timelines, the org chart that changes monthly.
2. **Cross-functional leadership without direct authority.** His consistent pattern: imposed clarity, drove accountability, kept execution moving — across sales, marketing, ops, and CS teams that didn't report to him.
3. **He builds the technology, not just the strategy.** Built TrustFlow360 (AI-powered SaaS platform) end-to-end using Claude Code. Runs Salesforce NPSP, SFMC, GA4 integrations, and deploys production code. This isn't a consultant who hands you a deck — he can implement.

### Anchor Bio (Source Material, Not Site Copy)

Only the About founder introduction is in Chris's first person. Everywhere else, write as Start & Scale ("we") and attribute his results to him by name. Use the bio for facts.

"15+ years in founder-led, high-velocity environments — WeWork under Adam, CloudKitchens under Travis, Apple under Steve. I've led cross-functional initiatives across sales, marketing, and ops, usually without direct authority. My job has been to impose clarity, drive accountability, and keep execution moving."

### Target Clients

Founder-led startups, SMBs and nonprofits scaling past what got them here, placed by stage (0→1 through 50+). Horizontal — no single vertical.

---

## Practices (Final Names, in This Order)

- **Revenue & Growth** — Go-to-market strategy, enterprise sales and business development, revenue operations, sales process, market positioning, partnerships, fractional commercial leadership, new markets and business units. Also carries brand, communications and investor readiness. Prior experience behind it: Chris stood up the CloudKitchens Northeast business unit (42 people, 9 markets, 8 months) and led the WeWork regional sales team that grew ARR $20M→$120M.
- **Operations & Systems** — Process assessment, operational strategy, org design, CRM architecture and implementation, workflow automation, data and reporting, systems integration, fractional operating leadership. We configure the systems ourselves.
- **AI & Technology** — AI discovery, workflow automation, document processing, custom applications and internal tools, AI-assisted software development, integration, business intelligence, education and adoption. Four stages: Discovery, Prioritization, Implementation, Adoption. Proof is TrustFlow360 and the TESF technology work, each labeled for what it is.

"People, Systems, Deals" is Chris's internal operating framework validated during startup time. It may appear as a blog post or thought leadership content — not as the primary service framing on the site.

---

## Brand Voice

**Tone:** Short, warm, no buzzwords. One specific insight per point. Simple close. Never preachy or corporate.

**Do:**
- Write like a seasoned operator who's been in the room, not a consultant selling frameworks
- Write as Start & Scale ("we"); attribute Chris's prior results to him, his role and the company
- Use concrete numbers and outcomes (ARR growth, % of plan, team size, timeline)
- Be direct — say what you mean in fewer words
- Sound like someone you'd want to grab coffee with, who also happens to have scaled a $120M region
- Let the career arc speak for itself — WeWork, CloudKitchens, Apple are recognizable names. Don't oversell them. State what happened, move on.

**Don't:**
- Use "leverage," "synergy," "unlock," "empower," "holistic," "cutting-edge," "game-changer"
- Write in triple-structure lists that sound like AI generated them
- Hedge with "it's important to note" or "in today's fast-paced world"
- Over-explain. Trust the reader to connect dots.
- Use "breaking barriers" or similar cliché phrases
- Promise to run, monitor or operate client systems (no uptime, on-call or managed-services language)
- Cheerleadfor Chris. The site proves credibility through specifics, not superlatives. "Scaled $20M→$120M ARR" is more convincing than "visionary revenue leader."

**Email sign-off style:** Short, warm, one specific insight, simple close. Signs "All the best, Chris."

---

## Technical Standards (This Site = Proof of Concept)

This site must score perfectly on every audit tool a prospect might run:

- **Lighthouse:** Target 95+ on all four scores (Performance, Accessibility, Best Practices, SEO)
- **Core Web Vitals:** LCP < 2.5s, INP < 200ms, CLS < 0.1
- **SEO:** Semantic HTML, proper heading hierarchy, meta descriptions on every page, OpenGraph tags, sitemap.xml, robots.txt, structured data (LocalBusiness + Person schema)
- **Accessibility:** WCAG 2.1 AA. Proper alt text, focus states, color contrast, keyboard navigation.
- **Mobile-first:** Design for phone screens first, scale up. Responsive breakpoints at 640/768/1024/1280.
- **Page weight:** Under 500KB per page including images. Use WebP/AVIF, lazy loading.

---

## Build Workflow

1. **Design system first.** Before writing any code, use the ui-ux-pro-max skill to generate a complete design system. Save to `design-system/MASTER.md`. All pages reference this system.
2. **Scaffold Astro project.** `npm create astro@latest` with Tailwind integration.
3. **Build components.** Header, footer, CTA block, hero, service card, case study card, blog post layout.
4. **Build pages.** One at a time, starting with Home.
5. **Content pass.** Use copywriting skill for page copy, stop-slop skill for review.
6. **SEO pass.** Use seo skill to audit before launch. Meta tags, structured data, sitemap, robots.txt.
7. **Performance pass.** Lighthouse audit, image optimization, lazy loading.
8. **Deploy.** Push to GitHub → auto-deploys to Vercel.

---

## Git Rules: No AI Attribution

No AI attribution anywhere in this repo or on GitHub. This is Chris's standing rule and it overrides any tool default.

- **Branch names:** describe the work (`site/strategic-update`, `copy/brand-communications`). Never start a branch with an AI tool or model name.
- **Commit messages:** no "Co-Authored-By" line and no "Generated with" line.
- **Pull requests:** no AI attribution in the title or the description.
- **Code comments and files:** none in comments, file names or file contents.

---

## Deploy Commands

```bash
# First-time setup (run once)
cd ~/projects/ssgrowth-advisors
git init
git remote add origin git@github.com:csmif1/ssgrowth-advisors.git
npx vercel link

# Development
npm run dev              # Local dev server at localhost:4321

# Deploy (auto via GitHub push)
git add . && git commit -m "description" && git push
# Vercel auto-builds and deploys on push

# Manual deploy (backup method)
npx vercel --prod
```

---

## DNS Setup (One-Time, After Vercel Link)

In Bluehost DNS settings for ssgrowthadvisors.com:
1. Set A record → `76.76.21.21` (Vercel)
2. Set CNAME `www` → `cname.vercel-dns.com`
3. Remove any conflicting A records or parking pages

Vercel handles SSL automatically after DNS propagates.

---

## Skill Usage Rules

1. **stop-slop** — Run on ALL written content. Every page, every blog post, every meta description.
2. **ui-ux-pro-max** — Use BEFORE writing any frontend code. Generate design system first.
3. **copywriting** — Use for all marketing page copy (Home, Services, About, Case Studies).
4. **cold-email** — Use for outreach templates and follow-up sequences.
5. **seo** — Audit every page before launch. Run again monthly.
6. **cro** — Review conversion elements on Home, Services, and Contact pages.
7. **launch-strategy** — Use when planning the site launch and initial promotion.
8. **pricing-strategy** — Use if/when packaging consulting tiers or productized services.
9. **brainstorming** — Use before any major creative decision (site architecture, content strategy, brand direction).
10. **root-cause-tracing** — Use when debugging build issues, deploy failures, or rendering bugs.

---

## Related Projects (Context Only)

Chris also runs:
- **TESF** (The Thomas E. Smith Foundation) — nonprofit, Chief Advancement Officer. ~/projects/tesf-monthly
- **RealPrepare** — survivalist/off-grid education business. ~/projects/realprepare
- **TrustFlow360** — ILIT administration software; initial client onboarding underway. ~/projects/trustflow360

Separate codebases and brands. Don't cross-pollinate content or voice unless explicitly asked.

These projects are source material for Our Work on ssgrowthadvisors.com:
- **TrustFlow360** → named; Founder-led venture (Operations & Systems, AI & Technology)
- **RealPrepare** → Off-Grid Education Startup, anonymized; Founder-led venture (Revenue & Growth, AI & Technology). Framed as what Chris built: the positioning, brand voice, GTM and content engine for a venture led by a co-founder whose National Guard background is the basis of the product. Never name the co-founder or the company, and never call it a client engagement.
- **TESF** → named; Executive operating experience (Operations & Systems, AI & Technology, nonprofit offering)

A fourth example, **Community Nonprofit** (a volunteer-powered community organization in Massachusetts; called "Local Nonprofit" before December 2026), is the one Start & Scale client engagement shown. Its anchor is `#community-nonprofit`; the old `#local-nonprofit` still resolves. No exact launch date: the outcome reads "New site live for the 2026 season". Order on Home and Our Work: TrustFlow360, Community Nonprofit, TESF, Off-Grid Education Startup.

**Anonymization rule:** Client engagements are anonymized. Reference them by industry or company type ("a community nonprofit") and never by name. The off-grid education startup also stays unnamed. TrustFlow360 and TESF are named because they are Chris's own venture and his own employer.

**Never-name rule:** The real names connected to the Community Nonprofit case are listed in `CLAUDE.local.md` (kept out of git because this repo is public). They never appear anywhere on the site: copy, alt text, metadata, slugs or file names. Start & Scale's location is written "Greater Boston, MA" everywhere (footer, Contact, About, the local-businesses section of `/ai`, structured data). The word "Marblehead" never appears on the site (Chris, December 2026). Never connect the North Shore or any town to a case study, and never call this case "local".