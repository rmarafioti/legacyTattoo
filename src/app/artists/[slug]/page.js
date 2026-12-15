// One artist's page: their profile from the CMS (Staff Profiles), showing only the parts it has:
// the main photo, the bio, the email, the links and the portfolio. Each published artist's page
// is built static from the list; a wrong or unpublished slug shows the site's 404 page.
import Image from "next/image";
import { notFound } from "next/navigation";

import Portfolio from "@/app/_components/Portfolio";
import { ADDRESS, SITE_NAME } from "@/app/_data/site";
import { getStaffProfile } from "@/app/_lib/getStaffProfile";
import { getStaffProfiles } from "@/app/_lib/getStaffProfiles";

import layout from "@/app/_styling/layout.module.css";
import styles from "@/app/_styling/artist.module.css";

// A line with nothing but whitespace on it, between two sections of a bio.
const BLANK_LINE = /\n\s*\n/;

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
    description: `${profile.name}, tattoo artist at Legacy Tattoo Chicago, ${ADDRESS}`,
  };
}

export default async function Artist({ params }) {
  const { slug } = await params;
  const profile = await getStaffProfile(slug);
  if (!profile) notFound();

  return (
    <main className={layout.pageMain}>
      {/* The profile sets this block's width; the portfolio below matches it. */}
      <div className={styles.content}>
        {/* The photo on the left, the name, bio, email and links on the right. */}
        <div className={styles.profile}>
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
          <div className={styles.details}>
            <h1 className={`${layout.pageHeading} ${styles.name}`}>
              {profile.name}
            </h1>
            {profile.bio && (
              <div className={styles.bio}>
                {/* Each blank line in the bio starts a new paragraph, so the space between
                    sections is a margin rather than an empty line. The text never changes
                    order, so the index is a stable key. */}
                {profile.bio.split(BLANK_LINE).map((paragraph, index) => (
                  <p key={index} className={styles.bioParagraph}>
                    {paragraph}
                  </p>
                ))}
              </div>
            )}
            {/* The email and links as buttons, in a row. */}
            {(profile.email || profile.links.length > 0) && (
              <ul className={styles.contactLinks}>
                {profile.email && (
                  <li>
                    <a
                      className={styles.contactLink}
                      href={`mailto:${profile.email}`}
                    >
                      {profile.emailText}
                    </a>
                  </li>
                )}
                {profile.links.map((link) => (
                  <li key={link.url}>
                    <a
                      className={styles.contactLink}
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
          </div>
        </div>
        {profile.portfolio.length > 0 && (
          <Portfolio photos={profile.portfolio} />
        )}
      </div>
    </main>
  );
}
