// The robots.txt at /robots.txt: every crawler may read every page, not the API routes (the
// revalidate route only answers the CMS), and is pointed to the sitemap.
import { SITE_URL } from "@/app/_data/site";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
