# Florin Lucan, portfolio

[![Playwright](https://github.com/LucanF/florin-lucan-portfolio/actions/workflows/playwright.yml/badge.svg)](https://github.com/LucanF/florin-lucan-portfolio/actions/workflows/playwright.yml)

Live: **[florin-lucan-portfolio.vercel.app](https://florin-lucan-portfolio.vercel.app)**

A static Next.js site with a WebGL background that drifts like smoke and leans toward the pointer. It is exported as plain HTML, CSS and a small amount of JavaScript, and it falls back to a still frame for visitors who prefer reduced motion.

## Test suite

The site is covered by a [Playwright](https://playwright.dev) suite that runs on every push, on a desktop and a phone viewport.

| Spec | What it checks |
| --- | --- |
| `home.spec.ts` | Title, meta description, a single h1, the main call to action, no console errors or failed requests, the background stays decorative, no sideways scrolling |
| `navigation.spec.ts` | Header links land on their sections, the header collapses on phones, in-page jumps |
| `projects.spec.ts` | Every featured project and local business site is listed with a secure link and a highlight video, and the industry filters work |
| `contact.spec.ts` | The contact form blocks empty sends, posts the right fields, and only says "sent" once the mail service accepts it (the service is mocked, so tests never send real email) |
| `accessibility.spec.ts` | axe scan for WCAG 2.1 AA with no serious or critical issues, keyboard focus on the main action, reduced motion |
| `tour.spec.ts` | A recorded walkthrough that ticks off each check on screen (the video on the site) |

A second CI job pings all 26 live projects linked from the portfolio, so a dead demo shows up as a failing check.

```bash
npm install
npx playwright install chromium
npm test                                  # desktop and phone
npx playwright test --project=tour        # recorded walkthrough, video in test-results/
CHECK_EXTERNAL=1 npx playwright test -g "@external"
```

## Development

```bash
npm run dev
npm run build    # static export to out/
```

Design process informed by [Darkroom](https://github.com/alexandruiftimi-ns/darkroom) (MIT).
