// The sitemap's entries (src/app/sitemap.js), so search engines find every page: the home page,
// Our Artists, then each published artist's page, in the site owner's order. The CMS's list gives
// no dates, so no entry carries one. Kept apart from sitemap.js so it can be tested without
// Next.js.

// The site's own pages (docs/site.md → Pages), the home page first.
const PAGE_PATHS = ["/", "/artists"];

export function buildSitemap({ profiles, siteUrl }) {
  const pages = PAGE_PATHS.map((path) => ({ url: `${siteUrl}${path}` }));
  const artistPages = profiles.map((profile) => ({
    url: `${siteUrl}/artists/${profile.slug}`,
  }));
  return [...pages, ...artistPages];
}
