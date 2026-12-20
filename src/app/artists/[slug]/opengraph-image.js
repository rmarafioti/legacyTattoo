// An artist's share card (_lib/shareCardImage.js): their photo beside their name and the shop, or
// the site's card when they have no photo. Built static for each published artist, like their
// page, and refreshed with the cms tag. The alt is the shop's name, since it can't vary by artist.
import { SHOP_NAME } from "@/app/_data/site";
import { getStaffProfile } from "@/app/_lib/getStaffProfile";
import { getStaffProfiles } from "@/app/_lib/getStaffProfiles";
import { SHARE_CARD_SIZE } from "@/app/_lib/pageMetadata";
import {
  SHARE_CARD_CONTENT_TYPE,
  artistCardImage,
} from "@/app/_lib/shareCardImage";

export const alt = SHOP_NAME;
export const size = SHARE_CARD_SIZE;
export const contentType = SHARE_CARD_CONTENT_TYPE;

// One card per published artist, built with the pages (as page.js's paths are).
export async function generateStaticParams() {
  const profiles = await getStaffProfiles();
  return profiles.map((profile) => ({ slug: profile.slug }));
}

export default async function Image({ params }) {
  const { slug } = await params;
  const profile = await getStaffProfile(slug);
  return artistCardImage(profile);
}
