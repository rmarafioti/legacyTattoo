// One artist's page: their profile from the CMS (Staff Profiles), showing only the parts it has:
// the main photo, the bio, the email and the links. The portfolio comes later, once it's
// uploaded. Each published artist's page is built static from the list; a wrong or unpublished
// slug shows the site's 404 page.
import Image from "next/image";
import { notFound } from "next/navigation";

import { SITE_NAME } from "@/app/_data/site";
import { getStaffProfile } from "@/app/_lib/getStaffProfile";
import { getStaffProfiles } from "@/app/_lib/getStaffProfiles";

import styles from "@/app/_styling/artist.module.css";

export async function generateStaticParams() {
  const profiles = await getStaffProfiles();
  return profiles.map((profile) => ({ slug: profile.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const profile = await getStaffProfile(slug);
  if (!profile) return {};

  return {
    title: `${profile.name} | ${SITE_NAME}`,
    description: `${profile.name}, tattoo artist at Legacy Tattoo Chicago, 2828 N. Milwaukee Ave.`,
  };
}

export default async function Artist({ params }) {
  const { slug } = await params;
  const profile = await getStaffProfile(slug);
  if (!profile) notFound();

  return (
    <main className={styles.main}>
      <h1 className={styles.heading}>{profile.name}</h1>
      {profile.photo && (
        <Image
          src={profile.photo.src}
          width={profile.photo.width}
          height={profile.photo.height}
          // The name is the page's heading, so a photo without alt text is decorative.
          alt={profile.photo.altText ?? ""}
          // The photo is as wide as a card on Our Artists, or the screen's width on a phone.
          sizes="(max-width: 667px) 100vw, 300px"
          // The page's largest paint, above the fold.
          loading="eager"
          className={styles.photo}
        />
      )}
      {profile.bio && <p className={styles.bio}>{profile.bio}</p>}
      {profile.email && (
        <a className={styles.link} href={`mailto:${profile.email}`}>
          {profile.emailText}
        </a>
      )}
      {profile.links.length > 0 && (
        <ul className={styles.links}>
          {profile.links.map((link) => (
            <li key={link.url}>
              <a
                className={styles.link}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.text}
              </a>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
