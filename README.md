# Legacy Tattoo Chicago

The website of Legacy Tattoo Chicago, a tattoo shop at 2828 N. Milwaukee Ave.: a static Next.js site with the shop's details, a storefront photo, hours, map and an appointment request form (sent through the CMS) on the home page, and an Our Artists page listing the shop's artists from the 3D Web Dev Headless CMS. Live at https://www.legacytattoochicago.com. Built by 3D Web Dev from the `frontend_scaffold` template.

## Local setup

Requires Node 24.

```sh
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

The site builds and renders with an empty `.env.local`: with `HEADLESS_CMS_API_URL` unset, CMS content is simply empty. All the variables are server-only (`.env.example` lists them, and `docs/cms/client-website.md` explains them).

## Scripts

| Script                            | What it does                      |
| --------------------------------- | --------------------------------- |
| `npm run dev`                     | Development server                |
| `npm run build` / `npm start`     | Production build, and serve it    |
| `npm test` / `npm run test:watch` | Unit tests (Vitest)               |
| `npm run lint`                    | ESLint                            |
| `npm run format`                  | Prettier, run before every commit |

CI (`.github/workflows/ci.yml`, copied from client-kit) runs on every pull request and push to `main`: `check` runs lint, the Prettier check, the tests, the build and a dependency check (`npm audit`), and `cms` checks that `docs/cms/` matches client-kit.

## Docs

- `CLAUDE.md`: architecture, conventions, testing and the review checklist.
- `docs/cms/`: how the site talks to the 3D Web Dev Headless CMS. Synced from client-kit; never edited here.
- `docs/site.md`: this site's details, the contact form's fields and its quirks.

The contact form's artists come from the CMS's staff profiles, the same as Our Artists: publish or draft an artist in the CMS to change them.
