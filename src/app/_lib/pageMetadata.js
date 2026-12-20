// The metadata of a page: its title and description, its canonical URL, and its Open Graph and
// Twitter title, description and URL, so a shared link names the page. A page's own openGraph and
// twitter replace the layout's whole, so the site name and card type are given again here, and so
// is the share card: a page's own openGraph drops the one it would inherit from
// src/app/opengraph-image.js, and a card named here outranks one beside the page, so the card is
// always named by its route (and twitter-image.js by its own).
import { SHOP_NAME } from "@/app/_data/site";

// The share cards' size (_lib/shareCardImage.js), here so page metadata can name it too.
export const SHARE_CARD_SIZE = { width: 1200, height: 630 };
// A share card, as every opengraph-image.js and twitter-image.js describes it.
const SHARE_CARD = { ...SHARE_CARD_SIZE, alt: SHOP_NAME };

// title is the page's full title, path its path from the site's root ("/artists"). cardPath is
// the folder of the page's share card: the site's card at the root by default, or an artist's own
// ("/artists/<slug>").
export function pageMetadata({ title, description, path, cardPath = "" }) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SHOP_NAME,
      title,
      description,
      url: path,
      images: { url: `${cardPath}/opengraph-image`, ...SHARE_CARD },
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: { url: `${cardPath}/twitter-image`, ...SHARE_CARD },
    },
  };
}
