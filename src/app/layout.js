// The root layout around every page: the site's two fonts (as CSS variables on <body>), the
// accessibility settings and the navbar (AppWrapper, given the artists from the CMS for its Our
// Artists dropdown), the page's background (with the fade-in) and the footer around the page
// content, and the site-wide defaults of the metadata (each page adds its own canonical URL and
// share card through pageMetadata()). The icons are files beside this one, which Next.js links on
// its own: favicon.ico, icon.png and apple-icon.png (docs/site.md → SEO).
import { Playfair_Display, Source_Sans_3 } from "next/font/google";

import AppWrapper from "@/app/_components/AppWrapper";
import Footer from "@/app/_components/Footer";
import {
  SHOP_NAME,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/app/_data/site";
import { getStaffProfiles } from "@/app/_lib/getStaffProfiles";

import "./globals.css";
import styles from "@/app/_styling/layout.module.css";

// The body font, Source Sans 3: a variable font, so every weight the CSS uses is real.
const sourceSans = Source_Sans_3({
  variable: "--main-font",
  subsets: ["latin"],
});

// The display font, Playfair Display (variable too): the address, phone, tagline and headings.
const playfair = Playfair_Display({
  variable: "--display-font",
  subsets: ["latin"],
});

// metadataBase makes every relative URL in metadata absolute, which link previews need. No
// canonical here, so a page without its own (the 404 page) claims none.
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  description: SITE_DESCRIPTION,
  openGraph: { type: "website", siteName: SHOP_NAME },
  twitter: { card: "summary_large_image" },
};

export default async function RootLayout({ children }) {
  const profiles = await getStaffProfiles();
  // Only what the navbar shows goes to the browser.
  const artists = profiles.map(({ name, slug }) => ({ name, slug }));

  return (
    <html lang="en">
      <body className={`${sourceSans.variable} ${playfair.variable}`}>
        <AppWrapper artists={artists}>
          <div className={`${styles.page} fade-in`}>
            {children}
            <Footer />
          </div>
        </AppWrapper>
      </body>
    </html>
  );
}
