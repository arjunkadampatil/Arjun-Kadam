# Arjun Kadam · Portfolio

[![CI](https://github.com/arjunkadampatil/Arjun-Kadam/actions/workflows/ci.yml/badge.svg)](https://github.com/arjunkadampatil/Arjun-Kadam/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-4F46E5.svg)](LICENSE)

Personal portfolio of **Arjun Kadam**, B.Tech Computer Science, Sitare University (with SRMU, Lucknow), graduating May 2028.

**Live:** https://arjunkadam.vercel.app

It shows 14 projects and one startup, each with a real screenshot, two or three metrics, and Live and Code links. Every metric was copied from that project's own README or results files, and projects with no published number show none.

## What's on the page

- **Hero:** name, degree, links to Projects, Resume (PDF), GitHub, LinkedIn, LeetCode and email.
- **Projects:** 15 cards with filter chips (Full-stack, Backend/Java, ML/DL, GenAI, Data/IR, Systems/Languages, Startup). Team projects carry a "Team project" badge and a credit line naming teammates, matching each project's README.
- **Startup:** Karigari Andaz, a Shopify store for Lucknow chikankari.
- **Experience, Leadership, Scholarships, Skills, Contact.** The skills list holds only tools that appear in the projects.
- A 404 page, `sitemap-index.xml`, `robots.txt`, Open Graph image and canonical URLs.

## Stack

| Area | Choice |
|---|---|
| Framework | [Astro 7](https://astro.build) static output, no backend, no client framework |
| Styling | Tailwind CSS 4, Inter and Plus Jakarta Sans (self-hosted variable fonts) |
| Images | Screenshots of the live sites taken with Playwright, stored as WebP, resized and lazy-loaded by `astro:assets` |
| Interactivity | Two small inline scripts: filter chips and the light/dark toggle (no flash on load) |
| Tests | Playwright smoke tests at desktop and 360 px |
| CI | GitHub Actions: `astro check`, build, Playwright |

## Quality checks

Lighthouse 12, mobile emulation, local production build:

| Page | Performance | Accessibility | Best practices | SEO | CLS |
|---|---|---|---|---|---|
| Home | 96–99 | 100 | 100 | 100 | 0 |
| 404 | 97–100 | 100 | 100 | 100 | 0 |

The Playwright suite (`site/tests/smoke.spec.ts`) checks that:

- every section renders with no console errors and no horizontal scroll at 360 px;
- the filter chips show the right cards, and the theme toggle works and is remembered;
- unknown paths return the 404 page with status 404;
- every external link returns 200. LinkedIn returns 999 to automated clients, so it is only checked for a reply. LeetCode puts profiles behind a bot check, so the profile is confirmed through LeetCode's public API instead;
- every Live button opens its site in a new tab and the site answers 200.

## Run locally

Requires Node 22.23.4 or newer (CI uses Node 24).

```bash
cd site
npm ci
npm run dev          # http://localhost:4321
npm run check        # type check
npm run build && npx playwright install chromium && npm run test:e2e
```

Other scripts:

- `npm run screenshots [name ...]` re-captures the project screenshots from the live sites into `src/assets/screens/`.
- `npm run og` re-renders `public/og.png`.

Project data lives in [`site/src/data/projects.ts`](site/src/data/projects.ts).

## Deploy (Vercel)

| Setting | Value |
|---|---|
| Root directory | `site` |
| Framework preset | Astro |
| Build command | `npm run build` |
| Output directory | `dist` |
| Node.js | 24.x |
| Environment variables | none |

## Previous version

The first-semester version of this portfolio (static HTML pages, 2024) is preserved unchanged on the [`v1-archive`](https://github.com/arjunkadampatil/Arjun-Kadam/tree/v1-archive) branch.

## Team & Credits

- **Arjun Kadam:** the site, its content and the projects it describes. Team projects are credited on their cards and in their own READMEs: Team33 ATS (Anand Singh, Bhagwati, Maneesh Sakhwar), ClinicMS (Himanshu Kumar, Puneet Kumar, Dhanalaxmi), GAN MedAug (Bhagwati, Maneesh Sakhwar, Anand Singh) and SPEEK (Hiranya Patil, Guman Singh Rajpoot). EventSphere, eduSaathi and Matrix Decomposition Lab began as team projects and were rebuilt by Arjun; their original teams are named on the cards.
- **Open source:** Astro, Tailwind CSS, Fontsource (Inter by Rasmus Andersson, Plus Jakarta Sans by Tokotype), Playwright, sharp.

## License

[MIT](LICENSE)
