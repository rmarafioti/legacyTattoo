// The page's pathname as the navbar should read it. When Vercel regenerates the home page in the
// background (after the CMS's revalidate call or the hourly fallback), the regenerated page names
// its route "/index", and usePathname() returns that until the visitor navigates. Read as it is,
// the home page would lose its gold mark, Contact's line and the smooth scrolls (Navbar.jsx).

const REGENERATED_HOME = "/index";

export function sitePathname(pathname) {
  if (pathname === REGENERATED_HOME) return "/";
  return pathname;
}
