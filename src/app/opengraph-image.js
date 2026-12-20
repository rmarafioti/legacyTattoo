// The site's share card (_lib/shareCardImage.js), on every page but an artist's: the logo beside
// the shop's name, address and hours. An artist's own card (artists/[slug]/opengraph-image.js)
// replaces it on their page.
import { SHOP_NAME } from "@/app/_data/site";
import { SHARE_CARD_SIZE } from "@/app/_lib/pageMetadata";
import {
  SHARE_CARD_CONTENT_TYPE,
  siteCardImage,
} from "@/app/_lib/shareCardImage";

export const alt = SHOP_NAME;
export const size = SHARE_CARD_SIZE;
export const contentType = SHARE_CARD_CONTENT_TYPE;

export default function Image() {
  return siteCardImage();
}
