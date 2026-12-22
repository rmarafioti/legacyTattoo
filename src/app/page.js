// The home page: the logo, address and phone, the intro and the storefront photo, the hours, map and
// social links, and the contact form, whose artists are the staff profiles from the CMS. The page
// is marked up for search engines as the shop (schema.org TattooParlor microdata): its name,
// address, phone, hours, location, logo and social profiles, with no visible change. The layout
// renders the navbar, the page's background and the footer.
import Image from "next/image";
import { FaFacebook, FaInstagram } from "react-icons/fa6";

import ContactButton from "@/app/_components/ContactButton";
import ContactForm from "@/app/_components/forms/ContactForm";
import { logoPhoto, storefrontPhoto } from "@/app/_data/photos";
import {
  ADDRESS,
  CITY,
  FACEBOOK_URL,
  GEO,
  HOURS,
  INSTAGRAM_URL,
  PHONE,
  PHONE_HREF,
  POSTAL_CODE,
  REGION,
  SHOP_NAME,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/app/_data/site";
import { getStaffProfiles } from "@/app/_lib/getStaffProfiles";
import { pageMetadata } from "@/app/_lib/pageMetadata";

import styles from "@/app/_styling/landing_page.module.css";
import contactStyles from "@/app/_styling/contact_form.module.css";

export const metadata = pageMetadata({
  title: SITE_NAME,
  description: SITE_DESCRIPTION,
  path: "/",
});

export default async function Home() {
  const profiles = await getStaffProfiles();
  const artistNames = profiles.map((profile) => profile.name);

  return (
    <main
      className={styles.main}
      itemScope
      itemType="https://schema.org/TattooParlor"
    >
      {/* What search engines read about the shop that the page doesn't show as text. */}
      <meta itemProp="name" content={SHOP_NAME} />
      <link itemProp="url" href={SITE_URL} />
      <link itemProp="image" href={logoPhoto.src} />
      <div
        itemProp="geo"
        itemScope
        itemType="https://schema.org/GeoCoordinates"
      >
        <meta itemProp="latitude" content={GEO.latitude} />
        <meta itemProp="longitude" content={GEO.longitude} />
      </div>
      {HOURS.filter((entry) => entry.openingHours).map((entry) => (
        <meta
          key={entry.openingHours}
          itemProp="openingHours"
          content={entry.openingHours}
        />
      ))}
      <div>
        <Image
          src={logoPhoto.src}
          alt={logoPhoto.alt}
          width={logoPhoto.width}
          height={logoPhoto.height}
          priority
          className={styles.logo}
        />
      </div>
      <p
        className={styles.address}
        itemProp="address"
        itemScope
        itemType="https://schema.org/PostalAddress"
      >
        <span itemProp="streetAddress">{ADDRESS}</span>
        <meta itemProp="addressLocality" content={CITY} />
        <meta itemProp="addressRegion" content={REGION} />
        <meta itemProp="postalCode" content={POSTAL_CODE} />
      </p>
      {/* The number itself is the telephone: on the link, microdata would read its href. */}
      <a className={styles.phone} href={PHONE_HREF}>
        <span itemProp="telephone">{PHONE}</span>
      </a>

      <ContactButton />

      <section className={styles.section} id={styles.heroSection}>
        <section className={styles.section} id={styles.copySection}>
          <h1 className={styles.tagLine}>Professional Tattooing In Chicago.</h1>
          <p className={styles.copy}>
            Legacy Tattoo Chicago was opened in 2019 and aims to provide a warm,
            clean and welcoming atmosphere for all of our clients, from the
            person coming in for their first tattoo to the veteran tattoo
            collector. We hope to provide a meeting place between street shop
            aesthetic and custom shop quality, with a crew of talented artists
            waiting to make your ideas come to life.
          </p>
        </section>
        <Image
          className={styles.storefront}
          src={storefrontPhoto.src}
          alt={storefrontPhoto.alt}
          width={storefrontPhoto.width}
          height={storefrontPhoto.height}
          sizes="(max-width: 1200px) 90vw, 480px"
        />
      </section>
      <div className={styles.contactContainer}>
        <section className={contactStyles.contactSection}>
          <h2 className={contactStyles.contactUs}>Hours</h2>
          <section className={styles.hoursContainer}>
            {HOURS.map((entry) => (
              <div key={entry.days} className={styles.hoursSection}>
                <p className={styles.hours}>{entry.days}</p>
                <p className={styles.hours}>{entry.time}</p>
              </div>
            ))}
          </section>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d5936.397446157474!2d-87.71116!3d41.931581!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880fcd7413195555%3A0x2fa456f79d93178!2sLegacy%20Tattoo%20Chicago!5e0!3m2!1sen!2sus!4v1738202085970!5m2!1sen!2sus"
            width="600"
            height="450"
            className={styles.map}
            title="google_map_of_business_location"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
          {/* The icons are parchment, gold on hover with a mouse; each link's label names it. */}
          <a
            className={styles.socialLink}
            href={INSTAGRAM_URL}
            itemProp="sameAs"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <FaInstagram className={styles.socialIcon} aria-hidden="true" />
          </a>
          <a
            className={styles.socialLink}
            href={FACEBOOK_URL}
            itemProp="sameAs"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
          >
            <FaFacebook
              className={`${styles.socialIcon} ${styles.facebookIcon}`}
              aria-hidden="true"
            />
          </a>
        </section>
        <div className={styles.break}></div>
        <ContactForm artists={artistNames} />
      </div>
    </main>
  );
}
