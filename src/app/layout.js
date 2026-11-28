// The root layout around the page: the site's two fonts (as CSS variables on <body>), the
// accessibility settings (AppWrapper) around the page content, and the site-wide metadata. The
// favicon is src/app/favicon.ico.
import { Assistant, Cactus_Classical_Serif } from "next/font/google";

import AppWrapper from "@/app/_components/AppWrapper";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/app/_data/site";

import "./globals.css";

// The body font.
const assistant = Assistant({
  variable: "--main-font",
  weight: ["400", "600", "700"],
  subsets: ["latin"],
});

// The display font: the address, phone, tagline and headings.
const cactus = Cactus_Classical_Serif({
  variable: "--display-font",
  weight: ["400"],
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  description: SITE_DESCRIPTION,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${assistant.variable} ${cactus.variable}`}>
        <AppWrapper>{children}</AppWrapper>
      </body>
    </html>
  );
}
