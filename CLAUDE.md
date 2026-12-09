# CLAUDE.md

## Project

Kyle Potter's personal portfolio site — a static, dependency-free site (plain HTML/CSS/JS, no build step, no framework) that doubles as a job-search asset. `Kyle_Potter_Resume.pdf` is the source of truth for every fact on the site (dates, employers, metrics, certifications). Content can be rephrased and elevated for impact, but never contradict or invent facts that aren't backed by the resume.

## Working style — be agentic

- When given a change, plan it, then execute it end-to-end across every file it touches (`index.html`, `css/style.css`, `js/*.js`) in one pass. Don't stop mid-task to ask permission on styling or wording judgment calls — make the call, and only ask if the request is genuinely ambiguous between materially different outcomes.
- Take the complete, polished version of a request over the minimal literal one. If asked to remove something (e.g. numbering), also clean up the CSS/markup that only existed to support it — don't leave dead rules behind.
- Always visually verify changes yourself before reporting done — see below. Never claim something "looks good" without having looked at a rendered screenshot.

## Visual verification workflow

This site has no dev server built in. To check a visual change:

1. From the project root: `python3 -m http.server 8712 &` (kill any prior instance on that port first).
2. Screenshot with Playwright — if not already installed in the scratchpad dir, `npm install playwright --no-save && npx playwright install chromium` there once, then drive it headless: desktop (1440×900) and mobile (390×844) viewports, both `colorScheme: 'dark'` and `'light'`.
3. Check the page console for errors before calling it done.
4. Kill the http.server process when finished.

## Language and terminology — this site sells Kyle

Every word on this site is doing job-search work. When writing or editing resume-facing copy (hero summary, About section, experience bullets, skill framing):

- Lead with strong action verbs and senior/staff-level framing: architected, spearheaded, drove, orchestrated, engineered, hardened, operationalized — not "helped with" or "worked on."
- Quantify impact wherever the resume already supports a number — don't invent metrics, but don't bury ones that exist either.
- Use the vocabulary that FedRAMP/GovCloud/DevSecOps/SRE/platform-engineering recruiters and hiring managers actively search for and respond to, e.g.: zero-trust, shift-left security, compliance-as-code, platform engineering, SRE golden signals / SLOs / error budgets, incident command, FinOps, GitOps, infrastructure-as-code, supply-chain security, agentic AI / AI-assisted engineering. Reach for these when they're an honest description of the underlying work, not as decoration.
- Favor tight, confident phrasing over generic corporate filler ("responsible for," "helped with," "worked closely with").
- When in doubt about how to phrase an accomplishment more impressively, default to the version a staff-level hiring manager would find most credible and specific — not the most buzzword-dense one. Specificity impresses; keyword-stuffing reads as noise.

## Design language

- Dark-first, sleek "modern engineer" aesthetic: near-black background, teal (`--accent`) → blue (`--accent-2`) gradient accents, Inter for body copy, JetBrains Mono for technical/label accents.
- No section numbering (e.g. "01 About") anywhere — removed intentionally, don't reintroduce it.
- New sections/components must support both dark and light `prefers-color-scheme` and stay responsive down to ~375px wide.
