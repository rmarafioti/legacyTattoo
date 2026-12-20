// The Our Artists page: a short intro, then the shop's artists from the CMS (Staff Profiles), in
// the site owner's order. Each is a card linking to their own page: their name and, when they have
// one, their main photo (a portrait crop). With a mouse, the name is revealed over the photo on
// hover or focus; on touch screens it stays above the photo. On phones each card slides up and
// fades in as it scrolls into view. Built static; the revalidate route refreshes it when a
// profile changes.
import Image from "next/image";
import Link from "next/link";

import RevealOnScroll from "@/app/_components/RevealOnScroll";
import { SITE_NAME } from "@/app/_data/site";
import { getStaffProfiles } from "@/app/_lib/getStaffProfiles";
import { pageMetadata } from "@/app/_lib/pageMetadata";

import layout from "@/app/_styling/layout.module.css";
import styles from "@/app/_styling/artists.module.css";

export const metadata = pageMetadata({
  title: `Our Artists | ${SITE_NAME}`,
  description:
    "Legacy Tattoo Chicago's artists: illustrative, fine line, black and grey, color, traditional and realism. Walk-ins welcome at 2828 N. Milwaukee Ave.",
  path: "/artists",
});

export default async function Artists() {
  const profiles = await getStaffProfiles();

  return (
    <main className={layout.pageMain}>
      <h1 className={`${layout.pageHeading} ${styles.heading}`}>Our Artists</h1>
      <p className={styles.intro}>
        Looking for the right tattoo artist in Chicago? Every artist at Legacy
        Tattoo brings their own styles and strengths, from illustrative and fine
        line to black and grey, color, traditional and realism. Take a look at
        our artists to find the one who best fits your next tattoo, whether
        it&apos;s a small walk-in or a large-scale project over multiple
        sessions.
      </p>
      {profiles.length > 0 && (
        <ul className={styles.list}>
          {profiles.map((profile, index) => (
            <RevealOnScroll as="li" key={profile.id} className={styles.artist}>
              {/* The whole card links to the artist's page; the name names the link. */}
              <Link className={styles.card} href={`/artists/${profile.slug}`}>
                {!profile.photo && (
                  <h2 className={styles.name}>{profile.name}</h2>
                )}
                {profile.photo && (
                  <div className={styles.photoFrame}>
                    <h2 className={`${styles.name} ${styles.nameReveal}`}>
                      {profile.name}
                    </h2>
                    <Image
                      src={profile.photo.src}
                      width={profile.photo.width}
                      height={profile.photo.height}
                      // Inside the link the name says who it is, so the photo is decorative.
                      alt=""
                      // A card is a third of the 900px list, or the screen's width on a phone.
                      sizes="(max-width: 667px) 100vw, 300px"
                      // The first row (three cards, or one on a phone) is above the fold, and
                      // its first photo is the page's largest paint: load it now, the rest lazily.
                      loading={index < 3 ? "eager" : "lazy"}
                      className={styles.photo}
                    />
                  </div>
                )}
              </Link>
            </RevealOnScroll>
          ))}
        </ul>
      )}
    </main>
  );
}
