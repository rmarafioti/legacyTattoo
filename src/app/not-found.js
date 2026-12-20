// The site's 404 page, inside the layout (navbar and footer): for an address that doesn't exist,
// and for an artist's page whose profile is a draft, deleted or never existed.
import Link from "next/link";

import { SITE_NAME } from "@/app/_data/site";

import layout from "@/app/_styling/layout.module.css";

export const metadata = {
  title: `Page not found | ${SITE_NAME}`,
};

export default function NotFound() {
  return (
    <main className={layout.pageMain}>
      <h1 className={layout.pageHeading}>Page not found</h1>
      <Link className={layout.pageLink} href="/">
        Back to the home page
      </Link>
    </main>
  );
}
