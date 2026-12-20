// The sitemap at /sitemap.xml, built from the CMS's staff profiles (buildSitemap). Static like the
// pages: its CMS fetch carries the cms tag, so /api/revalidate refreshes it whenever an artist is
// published or removed, and it lists only the site's pages while the CMS isn't wired up.
import { SITE_URL } from "@/app/_data/site";
import { buildSitemap } from "@/app/_lib/buildSitemap";
import { getStaffProfiles } from "@/app/_lib/getStaffProfiles";

export default async function sitemap() {
  const profiles = await getStaffProfiles();
  return buildSitemap({ profiles, siteUrl: SITE_URL });
}
