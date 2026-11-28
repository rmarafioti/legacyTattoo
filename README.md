# Legacy Tattoo Chicago

The website of Legacy Tattoo Chicago, a tattoo shop at 2828 N. Milwaukee Ave.: one static Next.js page with the shop's details, hours, map, Instagram feed and an appointment request form (sent by EmailJS). Live at https://www.legacytattoochicago.com. Built by 3D Web Dev from the `frontend_scaffold` template.

## Local setup

Requires Node 24.

```sh
npm install
npm run dev                  # http://localhost:3000
```

No environment variables are needed.

## Scripts

| Script                            | What it does                      |
| --------------------------------- | --------------------------------- |
| `npm run dev`                     | Development server                |
| `npm run build` / `npm start`     | Production build, and serve it    |
| `npm test` / `npm run test:watch` | Unit tests (Vitest)               |
| `npm run lint`                    | ESLint                            |
| `npm run format`                  | Prettier, run before every commit |

CI (`.github/workflows/ci.yml`) runs lint, the Prettier check, the tests and the build on every pull request.

## Docs

- `CLAUDE.md`: architecture, conventions, testing and the review checklist.
- `docs/site.md`: this site's details, the contact form's fields and its quirks.

To change the artists in the contact form, edit `ARTISTS` in `src/app/_data/contactOptions.js`.
