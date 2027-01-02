# CLAUDE.md — Legacy Tattoo Chicago

@docs/cms/client-website.md
@docs/site.md

## Project Overview

The website of Legacy Tattoo Chicago, a tattoo shop at 2828 N. Milwaukee Ave., Chicago, at `https://www.legacytattoochicago.com`. It is a static site for people looking for a tattoo: the home page (the shop's address, phone, intro, a storefront photo, hours and map, and a contact form that requests an appointment with one of the shop's artists) and an Our Artists page, with a navbar and footer on every page. The site is wired to the 3D Web Dev Headless CMS. Our Artists lists the shop's artists from its Staff Profiles ability; posts and galleries aren't set up in the portal yet. Everything else on the site (the pages, layout, styling, its own images) lives in this repo.

The repo predates `rmarafioti/frontend_scaffold`, the template every 3D Web Dev client website now starts from. It was brought in line with it in issue #18 (the template's layout, tooling, Code Style and accessibility menu, keeping the site's production look) and onboarded to the CMS in issue #20 (`docs/cms/` synced from `client-kit`, `cmsFetch()`, the revalidate route, the CMS image folders, and `client-kit`'s CI). Issue #24 added the navbar and the Our Artists page, its first CMS content.

This site has no login, no database, no user accounts and no stored user data.

Production: this site runs on Vercel at `https://www.legacytattoochicago.com`.

## Site Details

This site's details (URL, Vercel project, image folder, the page and its sections, the contact form's fields), its abilities and its quirks are in `docs/site.md`.

## Tech Stack Summary

- Framework: Next.js 16.4.6 (App Router) / React 19.3.1 / JavaScript
- Rendering: static. Server Components by default; `/` and `/artists` build as ○, each artist's page as ●. CMS content is fetched at build/regeneration time.
- SEO: every page's metadata through `pageMetadata()` (`_lib/pageMetadata.js`: title, description, canonical URL, Open Graph and Twitter tags naming the page's share card). Share cards from `next/og`'s `ImageResponse` (`_lib/shareCardImage.js`, fonts in `_fonts/`): the site's card (`opengraph-image.js`, ○) and each artist's (`artists/[slug]/opengraph-image.js`, ●). `/sitemap.xml` (from the staff profiles) and `/robots.txt`. schema.org microdata: the shop (TattooParlor) on `/`, each artist (Person) on their page (`docs/site.md` → SEO).
- CMS data: one `server-only` `cmsFetch()` (`_lib/cmsFetch.js`), `getStaffProfiles()` (`_lib/getStaffProfiles.js`, for `/artists`, the navbar's artist dropdown through the layout, and the contact form's artists through `/`), `getStaffProfile()` (`_lib/getStaffProfile.js`, for `/artists/<slug>`), `sendContactMessage()` (`_lib/sendContactMessage.js`, the contact form's one POST) and `src/app/api/revalidate/route.js` for on-demand revalidation. Each further `getX()` comes with its ability.
- Contact form: sent through the CMS's contact route (`docs/cms/contact.md`) by the `sendContactMessage` Server Action (`_lib/sendContactMessage.js`), with a honeypot field checked on the server. The CMS emails each message to the shop (through Resend) with the visitor as Reply-To. No photos.
- Images: `next/image`. The logo and the storefront photo are in the site's own Cloudinary folder (`legacy_tattoo` on cloud `dzpne110u`); the Instagram and Facebook icons are `react-icons` glyphs, not images. CMS images (the artists' photos) come from this site's media folder in 3DWD's Cloudinary account (`docs/site.md`).
- Embeds: the Google map, as an iframe.
- Icons: `react-icons` (the accessibility menu, the portfolio viewer's arrows and close button, the navbar's artist arrow, and the home page's Instagram and Facebook links, parchment and gold on hover with a mouse). The navbar's hamburger is three CSS bars that morph into an X.
- Testing: Vitest
- Hosting: Vercel (project `legacy-tattoo`)

## Project Architecture

```
root
├── src/
│   ├── test/
│   │   ├── setup.js              *stubs server-only, clears the HEADLESS_CMS_* vars, unmounts what each test rendered
│   │   └── helpers.js            *mockFetch: the only fake network
│   └── app/
│       ├── api/
│       │   └── revalidate/
│       │       └── route.js      *POST only: checks the webhook secret, expires the cms tag (+ its test)
│       ├── artists/
│       │   ├── [slug]/
│       │   │   ├── opengraph-image.js *the artist's share card (their photo, or the site's card without one), from the artist list; twitter-image.js re-exports it
│       │   │   └── page.js       *an artist's page: photo, bio, email and links from the CMS, with Person microdata
│       │   └── page.js           *Our Artists: an intro, then the staff profiles from the CMS as cards, each a link
│       ├── _components/
│       │   ├── AppWrapper.jsx    *Client Component: the accessibility settings, the navbar, around the page
│       │   ├── ArtistsMenu.jsx   *Client Component: the navbar's Our Artists link and its dropdown of every artist (+ its test)
│       │   ├── ContactButton.jsx *Client Component: the Contact Us button (narrow screens), scrolls to the form
│       │   ├── Footer.jsx        *the footer on every page (rendered by the layout)
│       │   ├── Navbar.jsx        *Client Component: the fixed navbar, its Legacy Tattoo mark (home), its hamburger and the accessibility button
│       │   ├── Portfolio.jsx     *Client Component: an artist's portfolio, thumbnails (or a column of photos at 667px and below) (+ its test)
│       │   ├── PortfolioViewer.jsx *Client Component: the portfolio's modal viewer, with previous, next and close
│       │   ├── RevealOnScroll.jsx *Client Component: slides its content up and fades it in on scroll, on phones (the portfolio's photos, the Our Artists cards)
│       │   ├── accessibility/    *AccessMenu.jsx and Toggle.jsx (standard on every site)
│       │   └── forms/            *ContactForm.jsx (+ its test) and FormModal.jsx (standard on every site)
│       ├── _data/
│       │   ├── contactOptions.js *the contact form's No Preference choice, preferred days and its questions as the CMS gets them (its artists come from the CMS)
│       │   ├── photos.js         *the site's own images: the logo (and its transparent version for the share card), the storefront photo
│       │   └── site.js           *the site's name, description and URL, the shop's name, address, phone, hours and social profiles, the form's id
│       ├── _hooks/
│       │   ├── useContactFormInView.js *whether the home page's contact form is on screen, so Contact gets the navbar's line (+ its test)
│       │   ├── useDismiss.js     *closes a menu on Escape or a click outside (the artist dropdown, the hamburger, the accessibility menu)
│       │   ├── useModal.js       *open/closed state (the success modal, the portfolio viewer)
│       │   ├── usePortfolioViewer.js *the portfolio viewer's open state and current photo (next/previous wrap)
│       │   └── useRevealOnScroll.js *whether an element has scrolled into view (RevealOnScroll's slide-up fade-in)
│       ├── _fonts/               *the share cards' TTFs (Playfair Display, Source Sans 3): ImageResponse can't use next/font
│       ├── _lib/
│       │   ├── accessibilitySettings.js *the accessibility settings, saved in the visitor's browser (+ its test)
│       │   ├── buildSitemap.js   *the sitemap's entries: the pages, then each artist's page (+ its test)
│       │   ├── cmsFetch.js       *server-only: the only place the CMS is called (+ its test)
│       │   ├── formatPhone.js    *the phone field's "773 697 9793" format (+ its test)
│       │   ├── getStaffProfile.js *server-only via cmsFetch: one artist, by slug, for /artists/<slug> (+ its test)
│       │   ├── getStaffProfiles.js *server-only via cmsFetch: the artists for /artists (+ its test)
│       │   ├── pageMetadata.js   *a page's metadata: title, description, canonical, share tags and card
│       │   ├── scrollToContactForm.js *the smooth scroll to the form (Contact Us button, the navbar's Contact on /)
│       │   ├── sendContactMessage.js *Server Action: the contact form's message, through the CMS (+ its test)
│       │   ├── shareCardImage.js *the share cards (the site's, an artist's), drawn with ImageResponse
│       │   ├── sitePathname.js   *the navbar's pathname: a regenerated home page's "/index" read as "/" (+ its test)
│       │   └── validateContactMessage.js *the contact form's field checks (+ its test)
│       ├── _styling/             *all module.css files (snake_case); shared: layout (the page column and heading), heading (the gold display-font heading), button (the goldenrod pill), slide (every menu's slide), reveal (the scroll reveal)
│       ├── favicon.ico, icon.png, apple-icon.png *the site's icons: a gold Playfair L on the black → aubergine gradient (docs/site.md → SEO)
│       ├── globals.css           *global styling, the theme variables, the accessibility font settings
│       ├── opengraph-image.js    *the site's share card (logo, name, address, hours); twitter-image.js re-exports it
│       ├── robots.js             *robots.txt: everything but /api/, and the sitemap
│       ├── sitemap.js            *sitemap.xml from the staff profiles, refreshed with the cms tag
│       ├── not-found.js          *the site's 404 page (a wrong address, a draft or unknown artist)
│       ├── layout.js             *root layout (the two fonts, the artists for the navbar's dropdown, AppWrapper, the page's background, the footer, the metadata's defaults)
│       └── page.js               *the home page (the staff profiles' names for the contact form's artists), with TattooParlor microdata
├── docs/
│   ├── cms/                      *how the site talks to the CMS: synced from client-kit, never edited here
│   └── site.md                   *this site's details, its abilities, its quirks
├── .github/
│   └── workflows/
│       └── ci.yml                *client-kit's template: jobs cms (docs/cms drift) and check (lint, Prettier check, tests, build, npm audit)
├── .env.example                  *the HEADLESS_CMS_* names, empty
├── .gitignore                    *create-next-app's, plus !.env.example
├── .prettierignore               *docs/cms/
├── .prettierrc
├── eslint.config.mjs             *ESLint (Next.js config, and a ban on raw HTML), run with npm run lint
├── jsconfig.json                 *the `@/*` → `src/*` import alias
├── next.config.mjs               *images.remotePatterns: only this site's CMS and static Cloudinary folders; the security headers and Content Security Policy
├── vitest.config.mjs             *node environment, @ → src alias, setup file, mocks and stubs reset per test
├── AGENTS.md                     *Next.js agent notes, written and re-added by `next dev`
├── CLAUDE.md                     *project context, loaded automatically every session
└── README.md                     *human-facing overview and local setup
```

\*Folders prefixed with an underscore are excluded from routing. Every tested file has its `*.test.js` next to it (see Unit Tests).

## The CMS Integration

`docs/cms/` is the source of truth for everything between this site and the CMS. Follow it exactly. `client-website.md` is the base (env vars, the API, `cmsFetch()`, images, the revalidate route, the Next.js version check, testing) and is imported above. Each ability has its own doc beside it (`posts.md`, `galleries.md`, `contact.md`), read when the work touches that ability. `docs/site.md` says which abilities this site uses.

- **`docs/cms/` is synced from the client-kit repo and never edited here, not even a typo.** Every client website gets the same copy. Its facts come from the CMS backend's docs, and the backend's Documentation Sync keeps client-kit in step. If something in it looks wrong or out of date, tell Rich, and the backend session fixes it in client-kit.
- **Sync pull requests:** client-kit's Sync workflow opens a PR from `3dwd-sync[bot]` (branch `3dwd-sync/…`) whenever `docs/cms/` changes. Those PRs auto-merge once CI passes, once Rich turns that on in client-kit. Every other PR waits for Rich.
- **CI** (`.github/workflows/ci.yml`, copied unchanged from client-kit's `templates/ci.yml`; a change to it is made there) fails if `docs/cms/` differs from client-kit's main, or if a sync PR changes anything outside `docs/cms/`. While a sync PR is open, the drift check fails on other PRs until the sync merges.
- **A docs-only merge doesn't redeploy:** the Vercel project skips the build when only `docs/` changed.
- Before writing or changing any caching code, check the installed Next.js version as `docs/cms/client-website.md` → "Check the installed Next.js version" says. Read `AGENTS.md` (written by `next dev`) and the docs bundled in `node_modules/next/dist/docs/`, not memory. Next.js APIs change between versions.

## Project Setup

- **`.gitignore`:** create-next-app ignores `.env*`, which also hides `.env.example`. `!.env.example` keeps it committed.
- **`.prettierignore`:** lists `docs/cms/`, so `npm run format` never reformats the synced docs (any change there fails CI's drift check).
- **`vitest.config.mjs`:** the node environment, the setup file, `resolve.alias` for @ → `src` (Vitest doesn't read the `jsconfig.json` paths), and `mockReset`, `unstubEnvs` and `unstubGlobals` set to true.
- **`src/test/setup.js`:** stubs `server-only`, and sets the `HEADLESS_CMS_*` vars to undefined in a `beforeEach`, so a real key or secret can never reach a test.
- **`next.config.mjs`:** `images.remotePatterns` allows only this site's own folders on `res.cloudinary.com/dzpne110u` (`docs/cms/client-website.md` → Images, `galleries.md` → Images): the CMS uploads in `3dwd/legacytattoochicago` and `3dwd-dev/legacytattoochicago` and their gallery crops, and the static folder `legacy_tattoo`. It also sets the security headers and the Content Security Policy (Security below).
- **npm warning:** npm 11 may warn that `unrs-resolver` (from `eslint-config-next`) has an unapproved postinstall script. It's harmless: the platform binary installs as an optional dependency and lint runs fine.
- **Next.js version:** before writing code that touches a Next.js API, read `AGENTS.md` and the docs bundled in `node_modules/next/dist/docs/`, not memory. Next.js APIs change between versions.

## Standard on every site

These are part of every 3D Web Dev client website. They are restyled per site but never removed without Rich saying so.

- **The accessibility menu** (`_components/accessibility/`): Theme, Remove Font Style (a plain system font) and Font Size (four steps), with Reset. Every control is a real button, reachable and usable by keyboard. It closes with its button, Escape (the focus returns to its button) or a click outside, like the navbar's other menus (`_hooks/useDismiss.js`). Styled to match the site: the page's deep aubergine (`--gradient-end`) for the panel (its open button in the navbar is a bare icon, no circle), all in the copy font, gold-brown borders, gold labels, goldenrod pill buttons. Particular to this site, by Rich's decision:
  - **Its open button is in the navbar**, and the panel slides in to the left from the right edge, under the bar. Every menu's slide (this panel, the navbar's artist dropdown) is one shared set of rules in `_styling/slide.module.css`, timed by `--menu-slide-time` in `globals.css`; a new sliding menu uses it rather than its own. The panel keeps its own size and fonts (it sits outside the Remove Font Style class and the Font Size wrapper), so the settings change the page, not the menu. The navbar's links take Remove Font Style but not Font Size.
  - **On phones (667px and below) it fits the screen:** like the hamburger, the panel is never taller than the screen below the bar, scrolls inside itself when its content is taller (a phone's larger text size), and locks the page's scroll while it is open (`globals.css`, keyed on its button's `aria-expanded`).
  - **The theme does not follow the system preference.** Every visitor starts on the site's own look (black → aubergine gradient, gold headings and links, parchment text), on a light or a dark system. The menu's Dark theme switches to a plainer dark look (black → aubergine-black, gold headings and parchment text only), set as `data-theme="dark"` on `<html>`; Reset goes back. In the Dark theme the form fields and the success modal's box are a black-aubergine (`#2a0b21`, a step lighter than the page) with parchment text and a gold-brown edge; the buttons stay goldenrod.
  - **Remove Font Style** redefines `--main-font` (Source Sans 3) and `--display-font` (Playfair Display) to Arial inside the page (`.accessible-font` in `globals.css`).
  - **The settings are remembered** in the visitor's own browser (`localStorage`, `_lib/accessibilitySettings.js`, read through `useSyncExternalStore`) and restored on their next visit, and across open tabs. The server renders the defaults, so a saved setting applies just after the page loads. With storage blocked, they last for the visit. This is new to this site; the template resets on reload.
  - **Font Size** sets 16, 18, 20 or 22px on the page wrapper (`AppWrapper.jsx`). The site's text is sized in `em`, relative to it, so every step scales it; a new font size must be in `em` too, or it won't scale. The navbar is outside it and stays the same size at every step (Rich's decision); `--navbar-height` is in `rem` for that reason, so the page's top padding and the contact form's `scroll-margin-top` always match the bar.
- **The contact form** (`_components/forms/`): name, email, a required US 10-digit phone, artist, preferred day and message, checked in the browser by `_lib/validateContactMessage.js` (with the CMS's length limits), sent through the CMS by `sendContactMessage` (see Tech Stack), then a success modal. A field error the CMS sends back shows as that field's error. Its fields are recorded in `docs/site.md`.

## Security

- **Security headers** (`next.config.mjs`, on every route): no content-type guessing, no framing by other sites, only the origin sent as referrer to other sites, camera, microphone and location turned off, and HTTPS only for two years. HTTPS only leaves out `includeSubDomains` and `preload`, since the client's domain may have subdomains that aren't ours.
- **A Content Security Policy** (the same file): the browser loads scripts, styles, fonts and data only from this site, images only from this site and 3DWD's Cloudinary account, and frames only the Google map (`https://www.google.com`). No other site can frame this one, and inline event handlers are blocked. `/_next/image` URLs keep Next.js's own, stricter policy.
  - **Its limit:** inline scripts are allowed (`'unsafe-inline'`). Next.js puts each page's data, CMS text included, in inline scripts, and a static page can't carry a per-request nonce. So never rendering CMS text as HTML is the main defence, and the policy limits the damage.
  - **Development** also allows `'unsafe-eval'` and `ws:`, which React and hot reload need.
  - **On a Vercel preview,** the policy blocks Vercel's comment toolbar, so its console errors there are expected.
  - **Adding anything that loads from elsewhere** (an iframe, an outside script, analytics, a form sent from the browser, another image host, a font) breaks until its origin is allowed. Follow `docs/cms/client-website.md` → Security policy, allow only that origin, record it in the Embeds row of `docs/site.md`, and test it for real. Never a bare `*` or `https:`.
- **A lint rule against raw HTML** (`eslint.config.mjs`): `dangerouslySetInnerHTML`, `innerHTML`, `outerHTML` and `insertAdjacentHTML` fail `npm run lint`, in tests too. The structured data is microdata, so nothing is exempted.
- **A dependency check in CI:** `npm audit --omit=dev --audit-level=high`. A new high or critical advisory fails every open PR, sync PRs included, until the package is updated.
- **GitHub Actions pinned to a full commit SHA,** with the version in a comment, so a moved tag can't change what CI runs. A pin is updated in client-kit's `templates/ci.yml`, then the file is copied here.

## Anti-Patterns to Avoid

**Never call the CMS outside `cmsFetch()`:**
`_lib/cmsFetch.js` is the only place the CMS's content is fetched. It adds the API key, the cache tags and the hourly fallback, unwraps `{ data }` and throws on errors. A second fetch to the CMS anywhere else would drift from those rules. The one other call is the contact form's POST, made only by `_lib/sendContactMessage.js` (`docs/cms/contact.md`).

**Never expose a key or secret:**
`HEADLESS_CMS_API_KEY` and `HEADLESS_CMS_WEBHOOK_SECRET` are server-only. Never prefix them with `NEXT_PUBLIC_`, never read them in a Client Component, never commit them, never log them or an Authorization header.

**Never fetch CMS data from the browser:**
No `useEffect` or client-side hook that calls the CMS. `cmsFetch()` imports `server-only`, and only Server Components call the `getX()` functions. A browser fetch would expose the key and render the content after the page loads, which hurts SEO.

**Never send the contact form from the browser:**
The form sends only through the `sendContactMessage` Server Action, on the server, which checks the honeypot before calling the CMS. Don't add a second sender or an email service.

**A page must never quietly become dynamic:**
Fast static pages and SEO are why this site exists. Don't use `cookies()`, `headers()`, `searchParams`, `cache: "no-store"` or `dynamic = "force-dynamic"` on any page. After any change, confirm in the `next build` output that `/` (and any page that renders CMS content) is still ○ or ●, not ƒ. `/api/revalidate` is a route handler and builds as ƒ by design.

**Never make a page a Client Component:**
Pages and layouts stay Server Components, so they can export `metadata` and call `getX()`. `"use client"` goes only on a small interactive island (the accessibility menu, the contact form, the Contact Us button, the portfolio, the scroll reveal, the navbar's artist dropdown).

**Never render CMS text as HTML:**
A post paragraph's text is rendered through FormattedText (`docs/cms/posts.md`, Paragraph formatting), which builds `<b>`, `<i>` and `<a>` elements from its markup. All other CMS text is a plain React text node. Never use `dangerouslySetInnerHTML`.

**Never render an empty field:**
Optional CMS fields may be `null`. Skip them; never render "`null`" or an empty heading.

**Never hardcode CMS content:**
Content the CMS manages comes only from the CMS. No sample posts, fallback copy or placeholder content for it in the repo. With nothing to show, render nothing or the site's chosen empty message.

**Never add a redirect in front of the stored URL:**
The CMS stores `https://www.legacytattoochicago.com` (`docs/site.md`) and calls that exact URL. A www ↔ bare-domain redirect in front of it drops the Authorization header and breaks revalidation. Today the bare domain redirects to www, which is the right way round.

**The revalidate route does one thing:**
Check the secret, expire the cms tag, respond. No other work, no logging of the request.

**Never make aesthetic styling decisions:**
No CSS frameworks, no component libraries, no color, font or spacing choices. Styling is owned entirely by Rich. The agent's only layout job is basic structural formatting (flexbox only) to keep content readable. The required styles are functional: `white-space: pre-line` on post paragraphs, so line breaks show; `max-width: 100%; height: auto` on CMS images, so a large photo never overflows its container; and links in post paragraphs keep the browser's underline.

## Patterns and Preferences

**Server Components by default:**
Add `"use client"` only to a small interactive island. No Context or state library unless more than one component actually needs the value.

**Every image goes through `next/image`:**
The site's own images live in its Cloudinary folder (`docs/site.md`), listed in `_data/photos.js`, with real `width`, `height` and alt. Never hotlink an image from another site.

**The site's own data:**
Data the site uses (its images, the form's fixed choices, its name, address, phone, hours, social profiles and URL) lives in `_data/`. The shop's artists come only from the CMS's staff profiles: Our Artists, the navbar's dropdown, the contact form's artist choices and the sitemap all follow them.

**Theme colours are variables:**
Every colour in the site's CSS is a variable in `globals.css` (`--background`, `--foreground`, `--gold`, `--button`, `--button-text`, `--border`, `--gradient-end`, `--modal-backdrop`, `--viewer-backdrop` (behind the portfolio's enlarged photo), `--viewer-button` (the viewer's close button and arrows), `--name-shadow` (behind an artist's name over their photo on Our Artists), `--shadow` (the navbar's and the accessibility menu's drop shadow), and `--box-background`, `--box-text`, `--box-border` and `--field-scheme` for the form fields and the modal's box), with the dark theme's overrides under `:root[data-theme="dark"]`. A new colour is added there, not written literally in a module. Shared non-colour values live there too: `--page-spacing` (the pages' top and bottom space), `--heading-gap` (the room between a heading and the text below it, on every page), `--menu-slide-time`, and `--set-back` and `--set-back-time` (a clickable photo setting back on hover or focus: the Our Artists cards, the portfolio thumbnails).

**Every page has metadata:**
Every page exports its metadata through `pageMetadata()` (`_lib/pageMetadata.js`): its title, description, canonical path and share card (`/` and `/artists` the site's, each artist's page their own through `generateMetadata`). Name the card there: a page's own `openGraph` drops the inherited card, and a card named in metadata outranks an `opengraph-image.js` beside the page. The layout holds only defaults and no canonical, so the 404 page claims none. A new page gets an entry in `buildSitemap.js`'s `PAGE_PATHS`. Share card images are `ImageResponse`, which needs every column as a direct child of the card's root (a wrapper or fragment between them breaks the text's width).

**Saving notes:**
When Rich asks to save or remember something, write it into the most fitting project md file (`CLAUDE.md`, `docs/site.md` or `README.md`), not only into private memory, so it survives a context clear. In plan mode, where only the plan file can be edited, put the doc edit in the plan.

**In-line comments:**
Keep all code readable and explicit. Comments explain the logic in more abstract code, and every comment must be validated and true. Each file has a header comment explaining its purpose.

## Out of Scope (do not build)

- The artists' portfolios on their pages, until they're uploaded; posts and galleries, until they're set up in the portal and placed.
- Login, user accounts, a database, or storing any visitor data.
- New pages or content, unless Rich asks.

## Code Style

Formatting is Prettier with default settings (`.prettierrc`), run before every commit (`npm run format`), plus `npm run lint` clean.

- **File naming:** components in PascalCase.jsx (`ContactForm.jsx`), hooks in camelCase.js prefixed with use (`useModal.js`), CSS modules in snake_case (`contact_form.module.css`), everything else camelCase.js (`formatPhone.js`).
- **File shape, top to bottom:** header comment → `"use client"` if needed → imports (React, then Next, then third-party, then local, then styles) → module constants (`UPPER_SNAKE`) → helpers → the main export. Inside a component: hooks and state → derived values → handlers → JSX.
- **Exports:** components and pages use `export default function Name`. Hooks and lib functions are named exports (`export function useModal`, `export function formatPhone`).
- **Functions:** function declarations for components, hooks and helpers. Arrows only inline (callbacks, `.map`).
- **Naming:** booleans read as questions (`isOpen`, `hasSendFailed`).
- **Control flow:** early returns over nested if/else. No nested ternaries in JSX.
- **CSS:** font sizes in `em` (see the accessibility menu), colours as variables.
- **Quotes:** Prettier's defaults (double quotes).

## Code Review

A review is read-only. It produces findings; it never edits code. Fixes are their own task: plan in plan mode, Rich approves, build, verify, PR.

### Checklist

1. **Style is consistent** with Code Style above. If two files do the same thing two ways and neither is documented, raise it as a decision.
2. **No dead code:** unused imports, components, hooks, files, CSS selectors, dependencies, commented-out code.
3. **Explicit, then DRY:** extract on the third copy, or the second when the copies could drift.
4. **Comments are necessary and true**, and every file keeps an accurate header comment.
5. **Docs match code:** the architecture tree, `docs/site.md`, Progress and `README.md` describe what is in the repo.
6. **The Anti-Patterns still hold:** every CMS call through `cmsFetch()` and none from the browser, no key or secret exposed, `sendContactMessage` the only sender, a static page, no CMS HTML, empty fields or hardcoded CMS content, a revalidate route that does one thing, no aesthetic styling, no hotlinked image.
7. **Every state renders:** for the contact form, a field missing, a bad email, a bad phone, a send failure and a success; for the accessibility menu, every setting by mouse and by keyboard, on a light and a dark system.
8. **Tooling is clean:** `npm test`, `npm run lint`, `npm run format` (no diff) and `npm run build` pass, with `/` static, and the PR's CI (`cms` and `check`) is green.

### Output

Findings as a list, most important first. Each has: file and line, checklist item, what's wrong, proposed fix, and type: **bug**, **cleanup** or **doc**. Anything that needs Rich's style or spec call is marked **decision**, with no fix proposed until he decides.

## Unit Tests

Vitest, node environment (a component test opts into jsdom with `// @vitest-environment jsdom`). `npm test` runs the suite once; `npm run test:watch` while working. A failing test blocks a commit the same as a failing build.

### What is tested

The boundaries, where a mistake breaks the site silently or leaks a secret:

- **`cmsFetch()`:** returns empty when `HEADLESS_CMS_API_URL` is unset, without calling fetch; sends `GET {url}{path}` with `Authorization: Bearer <key>`; passes `next: { tags: ["cms", tag], revalidate: 3600 }`; returns the unwrapped data; returns the `notFound` value on a `404` when one is given, and throws on a `404` when none is; throws on a non-2xx response (`401`, `429`, `500`).
- **Each `getX()`** (`getStaffProfiles()`, `getStaffProfile()`): one test of its wiring: the path, its tag and its empty value (and its `notFound` value for one profile).
- **The revalidate route:** `401` with the documented body for a missing header, a wrong secret, and an unset `HEADLESS_CMS_WEBHOOK_SECRET`; `200` and the cms tag expired for the right secret. For the unset-secret case, send a full `Bearer <secret>`, not `"Bearer "` with nothing after it: header values are trimmed, so it arrives as `"Bearer"` and fails on length alone, and the test would pass even with the guard deleted.
- **`validateContactMessage()`:** each of the six fields missing (blank or whitespace), a bad email, a phone that isn't 10 digits, a name over 100 or a message over 5000 characters, and a valid message with no errors.
- **The accessibility settings:** the defaults when nothing is saved; saved settings come back; subscribers hear a save; an invalid or non-JSON entry gives the defaults; blocked storage keeps them for the visit.
- **`formatPhone()`:** the `773 697 9793` format, other characters dropped, at most 10 digits.
- **The contact form:** an empty form shows its errors and sends nothing; the artist choices are No Preference then the artists it is given; the phone formats as typed; a CMS field error shows as that field's error; a send failure shows the failure message; a success sends the form's fields and opens the success modal.
- **`sendContactMessage()`:** a filled honeypot reports sent and calls nothing; an unset `HEADLESS_CMS_API_URL` fails without calling fetch; a send posts to the contact route with the Bearer key, `X-CSRF-Protection: 1` and the body (name, email, message, and phone, artist and preferred day as extras); a 400 returns its fields; a network failure reports not sent.
- **`sitePathname()`:** a regenerated home page's `/index` reads as `/`; other paths stay the same.
- **`buildSitemap()`:** only the home page and Our Artists with no artists; each artist's page after them, in order.
- **The artist dropdown:** starts closed; the arrow opens it with a link to each artist's page; Escape closes it and returns the focus to the arrow; a click outside closes it; choosing an artist closes it and the hamburger; with no artists there is no arrow; on an artist's page Our Artists is marked current. Its hover opening is CSS, checked by hand.
- **The contact form in view:** false until it scrolls into the top half of the screen, true while there, false again after, and always false off the home page. jsdom has no IntersectionObserver, so the test fills one in.
- **The portfolio:** a thumbnail opens the viewer on its photo; next and previous wrap around; the arrow keys step through; Close shuts the viewer. jsdom has no `showModal()` or `close()` on `<dialog>`, so the test fills them in (they set and clear `open`).
- **A bug that was fixed:** write the failing test first, then fix the code, so it can't come back.

Don't write a test for: static markup, styling, metadata, a constant, or Next.js behaviour itself. Rendering is checked by hand (see Manual testing).

### The pattern every test follows

- **Location and naming:** the test sits next to the file it tests (`formatPhone.test.js`). Shared support lives in `src/test/`. One describe per unit; each it reads as a behaviour sentence: `it("refuses an email without a domain")`.
- **Arrange → Act → Assert,** separated by a blank line. One behaviour per test.
- **Test behaviour, not implementation:** assert on what the visitor sees and what was sent, never on internals.
- **Mock only the edges:** the network (`mockFetch` in `src/test/helpers.js`), so no test calls the real CMS; `next/cache`'s `revalidateTag`; `server-only` (`src/test/setup.js`); the `sendContactMessage` Server Action in the contact form's test (`vi.mock("@/app/_lib/sendContactMessage")`), so no test sends a real message; and a blocked `localStorage` (`vi.spyOn(Storage.prototype, …)`). Nothing else in our own code is mocked.
- **Independent:** mocks reset after each test (`vitest.config.mjs`). Tests pass in any order and alone.
- **No snapshots.**
- **Same rules as the rest of the code:** Code Style and Code Review apply to test files too.

### Manual testing

The contact form and the accessibility menu are checked in the browser on every change to them: a real message arrives in the shop's inbox (ask Rich before sending one, since the client receives it), and every menu setting works by keyboard on a light and a dark system. The page is compared side by side with production at desktop and mobile widths.

## Workflow Checklist

- Branch from an up-to-date main
- Check `docs/site.md`
- Create a plan in plan mode (EnterPlanMode / ExitPlanMode), never as a chat message
- On approval, build
- Checks after building:
  - Self-review the diff against Code Review → Checklist
  - `npm test` green; new or changed boundary code has tests per Unit Tests
  - `npm run lint`, `npm run format` and `npm run build` are clean, and `/` builds as static
  - No aesthetic styling added
  - Verified in the browser (`npm run dev`, then `next start` after a build)
- Only commit once the code is reviewed and approved and every check is green
- Commit, push and open a PR; the PR's CI (check) must be green, then Rich merges it on GitHub
- After a merge that changes code, check that the merge commit has a Vercel status (`gh api repos/rmarafioti/legacyTattoo/commits/<sha>/status`). Vercel has occasionally missed a push on other 3DWD repos; with no status after a few minutes, use Create Deployment on `main` in Vercel

When Rich says to commit, first update Progress below to describe the state after the PR merges, on the same branch. After a merge Rich runs `/clear`, so the next task starts from this file and `docs/` alone. Anything worth keeping must be written here first.

## Progress

- **Scaffold standards (issue #18):** the repo now follows `frontend_scaffold`'s layout, tooling and Code Style, without its CMS pieces. Next 16.4.6, React 19.3.1. Prettier, ESLint 10, Vitest and CI (lint, Prettier check, tests, build) added. The page is a Server Component with a `ContactButton` island. The contact form was rebuilt to the template's shape on EmailJS (real labels, `validateContactMessage`, `formatPhone` in place of `cleave.js`, `FormModal` with a CSS fade in place of `framer-motion`), with tests. The accessibility menu was added and styled to match the site: the default look ignores the system preference, the Dark theme is a plainer dark look, the text is in `em` so every font size step scales it, and the settings are remembered in the visitor's browser. In the Dark theme the form fields and the modal go dark. The social icons are self-hosted in `public/icons/` (they were hotlinked from Wikimedia), `remotePatterns` allows only the `legacy_tattoo` folder, the footer year is the build year, and the footer credit links to 3D Web Dev. `react-scroll-motion`, `cleave.js` and `framer-motion` were removed. Dependabot PR #17's security bumps are kept, and `npm audit` is clean.
- **CMS onboarding (issue #20):** the repo is in `client-kit`, and `docs/cms/` arrives by sync PR (`autoMerge` is off in `client-kit` until Rich turns it on). Added `cmsFetch()` (`server-only`), the revalidate route, the CMS image patterns for media folder `legacytattoochicago` (uploads and gallery crops, `3dwd` and `3dwd-dev`), their tests, `.env.example`, `.prettierignore` and `client-kit`'s CI (`cms` and `check`). Checked against production: the API key is accepted (`/api/public/posts` → `200`, empty), and the route answers the right secret with `200` and a wrong one with `401`. No CMS content renders yet, and the contact form stays on EmailJS.
- **#20's post-merge steps** are done (branch protection, auto-merge, Vercel's Ignored Build Step, the production `401` check). The sync auto-merge works: sync PR #23 merged itself and its branch was deleted. Only uptime monitoring remains from #20.
- **Navbar and Our Artists (issue #24):** a fixed navbar on every page (a home link, Our Artists, Contact → `/#contactform`, and the accessibility button, moved from the right edge), with the home link on the left and the other links on the right, and a hamburger (three bars that morph into an X, no motion with reduced motion) for Our Artists and Contact at 667px and below. On `/`, the home link slides back to the top and Contact slides down to the form like the Contact Us button (`_lib/scrollToContactForm.js`); from `/artists` they open `/` at its top or at `#contactform`. `/artists` lists the Staff Profiles from the CMS (`getStaffProfiles()`, + its test) in the site owner's order: name, and the portrait photo when there is one. It builds as ○. The page wrapper (the gradient and the fade-in) and the footer moved from `page.js` into the layout. The navbar's links take Remove Font Style but not Font Size, so the bar stays the same size; the accessibility panel keeps its own fonts and size. The Contact Us button stays. The artists show as cards (see below); the first row's photos load eagerly (the page's LCP), the rest lazily. Each name links to the artist's page, `/artists/<slug>` (`getStaffProfile()`, + its test): the name, and the photo, bio (line breaks kept), email (a mailto link with the CMS's `emailText`) and links (new tab) when the profile has them. Each artist's page builds as ● from `generateStaticParams` and has its own title (`generateMetadata`); a draft or unknown slug shows the site's 404 page (`not-found.js`, which also covers any wrong address). Headings on both pages match the home page's tagline (`1.875em`) and their text its copy (`1.25em`).
- **Portfolios, styling and the artist dropdown (issue #24, continued):**
  - **Each artist's page:** the photo on the left, the name, bio (split into paragraphs at blank lines) and the email and link buttons (goldenrod pills, pinned level with the photo's bottom) on the right. Then the portfolio: five square thumbnails per row, as wide as the profile, with a gold border on hover (see the styling round below). A thumbnail opens the viewer (`PortfolioViewer`): a full-screen dialog over a blurred backdrop, the photo in a fixed 4:5 frame, an aubergine close button and arrows with gold icons (they wrap, and the arrow keys step), the page's scroll locked. At 667px and below the order is name, photo, bio, buttons, portfolio, and the portfolio is the full photos in a column that slide up and fade in on scroll (`RevealOnScroll`).
  - **Our Artists:** an SEO intro and meta description, three cards per line (one at 667px and below). On touch screens the name sits above the photo, and the cards slide up on scroll; at 667px and below the name and photo match an artist's page, `1em` above a full-width photo. The mouse hover is in the styling round below.
  - **The navbar:** Our Artists has a dropdown of every artist (on hover with a mouse, or by its arrow; a submenu with lines between names in the hamburger), from `getStaffProfiles()` through the layout. The dropdown, the hamburger and the accessibility panel all slide (`slide.module.css`) and close on Escape or a click outside (`useDismiss`).
  - **Hover** effects apply only to mouse devices, site-wide. Every page has `--page-spacing` above and below its content.
  - **Audit:** shared page styles in `layout.module.css`, one goldenrod pill (`button.module.css`), the address and phone in `_data/site.js`, redundant reset declarations removed. The console's "artist_module css preloaded but not used" warning is fixed (the 404 page no longer imports a page stylesheet).
  - **The contact form's artists** come from the CMS's staff profiles.
- **Styling round (issue #24, continued), chosen by Rich from browser previews:**
  - **Colour and type:** the purple is now aubergine (`#3b0a2f`, viewer buttons `#702060`). Playfair Display (600) for headings and Source Sans 3 for text replace Cactus Classical Serif and Assistant. Every heading is gold through one shared class (`heading.module.css`); the copy is parchment (`--foreground: #e8dfcd`). Gold is only for headings and links: the address, phone, hours and footer are parchment, and so are the form fields and the success modal's box (with black text), and the footer's shop name is a gold heading. `--goldenrod` is gone.
  - **Layout:** one `--heading-gap` (1rem) between every heading and the text below it. Headings start at their copy's left edge and the copy is left-aligned, not justified; the home page's logo, address and phone and the footer stay centred. Up to 1200px every page has the home page's 5vw side margins. The phone number isn't underlined. The accessibility menu is all in the copy font.
  - **The navbar:** the Legacy Tattoo mark ("Legacy" over a spaced "TATTOO") replaces Home: parchment, gold on hover and on the home page, its left edge on the text's. The arrow, the hamburger and the accessibility icon are parchment, gold on hover or open. A gold line (fading in) marks Our Artists on `/artists` and every artist's page, that artist in the dropdown, and Contact while the home page's contact form is in the top half of the screen (`useContactFormInView`, + its test). The form's id is `CONTACT_FORM_ID` in `_data/site.js`.
  - **Hovers (mouse):** an Our Artists card's photo sets back inside its frame and darkens, and the name fades in over it, large (2.4em), wrapping if long; a portfolio thumbnail's photo sets back without darkening. Both use `--set-back` and `--set-back-time`. No more lift and tilt.
  - **Final touches:** the accessibility button in the navbar is a bare icon (no circle). An artist's photo-and-bio row has a fixed width (the 300px photo, the gap and the bio's 600px, capped at the screen), so a profile with no bio or buttons (Xan, Andy) is as wide as the others and every portfolio's thumbnails are the same size.
- **SEO and link previews (issue #24, continued, Rich's call before launch):** every page has a canonical URL and its own share title, description and card (`pageMetadata()`). Share cards from `ImageResponse`, chosen by Rich from rendered options: the site's (option B: on the black → aubergine gradient, the logo with its black made transparent, then "Legacy Tattoo Chicago" in gold, the address and the hours; no rule) on `/` and `/artists`, and each artist's (option D: their photo, "ARTIST", their name, the shop and address; the site's card without a photo), all built static. `/sitemap.xml` (home, Our Artists, each artist; `buildSitemap()`, + its test) and `/robots.txt`. Microdata: a TattooParlor on `/` (name, address with city, region and zip 60618 (confirmed by Rich), phone, hours, coordinates, logo, Instagram and Facebook) and a Person on each artist's page (name, photo, bio, links, job title, works for the shop). The home description is longer and names the address. The shop's hours, social links and name moved into `_data/site.js`. The home page's Instagram and Facebook icons are `react-icons` glyphs in parchment, gold on hover with a mouse, like the navbar's icons (Rich's pick of four); `public/icons/` is gone. New icons (favicon, icon, Apple icon): a gold Playfair "L" on the black → aubergine gradient, Rich's pick. The artist cards read the artist list, not each profile, after a local build hit the CMS's 30-a-minute limit (429). Brian and Xan are published in the CMS, so `UNPUBLISHED_ARTISTS` is gone and the form's artists come only from the CMS. Left for Rich after deploy: Google's Rich Results Test on `/` and an artist's page, Search Console (verify the domain, submit `https://www.legacytattoochicago.com/sitemap.xml`), and a share in iMessage or Facebook's Sharing Debugger to see the cards.
- **Phone menus at large text sizes (issue #24, continued, found in testing):** with a phone's text set larger, the open hamburger (Our Artists expanded) ran past the bottom of the screen, and Brian and Contact couldn't be reached: the panel hangs under the fixed bar with no height limit. At 667px and below the hamburger's panel and the accessibility panel are now capped at the screen below the bar (`calc(100dvh - var(--navbar-height))`) and scroll inside themselves (`overscroll-behavior: contain`), and while either is open the page behind it doesn't scroll (`globals.css`, `html:has(...)` keyed on the menu button's `aria-expanded`, like the portfolio viewer's lock). Wider screens are unchanged. Checked by Rich with Chrome's font size at Very large.
- **Home mark fix, storefront photo, contact form through the CMS (branch `feat/home-photo-cms-contact`):** the navbar's mark wasn't gold on the home page after Vercel regenerated it (ISR after a revalidate or the hourly fallback): the regenerated page names its route `/index`, so `usePathname()` returned `/index` until the visitor navigated, and the mark, Contact's line and the smooth scrolls all missed the home page. `sitePathname()` reads it as `/` (+ its test). The home page's SnapWidget Instagram feed is replaced by a photo of the storefront (in `legacy_tattoo` on Cloudinary, its metadata stripped first), its height following its width. The hero's two columns now line up with the two below them: the intro with Hours, the photo with Contact Us (480px each, the same side margins); at 1200px and below the intro and photo share the page's 90vw column. The contact form now sends through the CMS's contact route (`docs/cms/contact.md`): the `sendContactMessage` Server Action (+ its test), a honeypot, the CMS's length limits in `validateContactMessage`, CMS field errors shown on their fields, the fields renamed (`name`, `email`, `phone`, `artist`, `preferredDay`, `message`), and `@emailjs/browser` removed. Checked by Rich: a real message sent from the form through the production CMS arrived in the shop's inbox (2026-12-22). No new env variables: Resend lives in the CMS, and the form uses the existing `HEADLESS_CMS_API_URL` and `HEADLESS_CMS_API_KEY`. `/` still builds as ○. A build with a stale cache hit the CMS's flat 30-a-minute limit (`429`): `next build` prerenders in parallel workers, and each fetched the artist list and every profile for itself. 3d_wd_backend #155 fixed it on the CMS (released 2026-12-22): a key may now make 100 requests at once, then 30 a minute. Proof, 2026-12-22: a build against the production CMS with no cached data, 7 workers in parallel and no build-concurrency setting, generated all 42 pages with no `429` (twice: in a scratch copy, then in the repo with a full bucket). A second build within a few minutes of a cold one can still hit `429`, since the cold build spends much of the 100 and the bucket refills at 30 a minute: wait about 4 minutes between cold local builds. A temporary one-page-at-a-time setting in `next.config.mjs` covered the gap and was removed.
- **Security baseline, Lighthouse fixes and two layout fixes (issue #37, which took in what was left of #29):** the template's security headers, Content Security Policy, raw HTML lint rule and CI dependency check (Security above). The Google map stays as it is, loading without a click (Rich's decision): its third-party cookies keep failing two Lighthouse Best Practices audits, which is accepted. The navbar's artist arrow is 24px square (it was 21), and the home link has no `aria-label`, so its name is its visible text. At 1200px and below the storefront photo is never wider than 480px, and Hours and the contact form have the same 5vw side edges as the rest of the page.
- **Next:** PR #30 (all of issue #24) merged and went live on 2026-12-21. Open: Rich's post-deploy SEO checks (Google's Rich Results Test, Search Console and the sitemap, a test share of the cards); posts and galleries, waiting for the portal; uptime monitoring, still open from #20. The three `HEADLESS_CMS_*` variables are set in Vercel for Production and Preview (added 2026-12-12; without them a build renders no CMS content, since `cmsFetch()` returns empty). Previews sit behind Vercel's login: share one through the Vercel toolbar's Share link. Check a CSS change that could clash with another stylesheet in a production build (`npm run build`, then `npm start`), not only in dev: the production build loads stylesheets in a different order.

## Plan Authoring

When in plan mode, write the plan to be legible cold, understandable by someone who never saw the conversation that produced it. State what's being built, which files will be touched, and why this approach was chosen. Spell out what "same pattern as before" or "as discussed" means instead of writing it.

## Delegating to Subagents

Use subagents for research, exploration and investigation for a plan, and for completing smaller tasks.
