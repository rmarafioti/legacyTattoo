// The Our Artists page: the shop's artists from the CMS (Staff Profiles), in the site owner's
// order, each with their name and, when they have one, their main photo (a portrait crop). Built
// static; the revalidate route refreshes it when a profile changes.
import Image from "next/image";

import { SITE_NAME } from "@/app/_data/site";
import { getStaffProfiles } from "@/app/_lib/getStaffProfiles";

import styles from "@/app/_styling/artists.module.css";

export const metadata = {
  title: `Our Artists | ${SITE_NAME}`,
  description:
    "Meet the tattoo artists of Legacy Tattoo Chicago, 2828 N. Milwaukee Ave.",
};

export default async function Artists() {
  const profiles = await getStaffProfiles();

  return (
    <main className={styles.main}>
      <h1 className={styles.heading}>Our Artists</h1>
      {profiles.length > 0 && (
        <ul className={styles.list}>
          {profiles.map((profile) => (
            <li key={profile.id} className={styles.artist}>
              {profile.photo && (
                <Image
                  src={profile.photo.src}
                  width={profile.photo.width}
                  height={profile.photo.height}
                  // The name follows the photo, so a photo without alt text is decorative.
                  alt={profile.photo.altText ?? ""}
                  // A card is half the 600px list, or the screen's width on a phone.
                  sizes="(max-width: 667px) 100vw, 300px"
                  className={styles.photo}
                />
              )}
              <h2 className={styles.name}>{profile.name}</h2>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
