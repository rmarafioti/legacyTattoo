// The site's only page: the logo, address and phone, the intro and the Instagram embed, the hours,
// map and social links, the contact form, and the footer. Its metadata comes from the layout.
import Image from "next/image";

import ContactButton from "@/app/_components/ContactButton";
import ContactForm from "@/app/_components/forms/ContactForm";
import { facebookIcon, instagramIcon, logoPhoto } from "@/app/_data/photos";

import styles from "@/app/_styling/landing_page.module.css";
import contactStyles from "@/app/_styling/contact_form.module.css";

export default function Home() {
  // Evaluated when the static page is built, so it rolls over at the first deploy of a new year.
  const year = new Date().getFullYear();

  return (
    <div className={`${styles.page} fade-in`}>
      <main className={styles.main}>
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
        <p className={styles.address}>2828 N. Milwaukee Ave.</p>
        <a className={styles.phone} href="tel:+17736979793">
          773.697.9793
        </a>

        <ContactButton />

        <section className={styles.section} id={styles.heroSection}>
          <section className={styles.section} id={styles.copySection}>
            <h1 className={styles.tagLine}>
              Professional Tattooing In Chicago.
            </h1>
            <p className={styles.copy}>
              Legacy Tattoo Chicago was opened in 2019 and aims to provide a
              warm, clean and welcoming atmosphere for all of our clients, from
              the person coming in for their first tattoo to the veteran tattoo
              collector. We hope to provide a meeting place between street shop
              aesthetic and custom shop quality, with a crew of talented artists
              waiting to make your ideas come to life.
            </p>
          </section>
          <iframe
            className={styles.igWidget}
            src="https://snapwidget.com/embed/1087637"
            allowtransparency="true"
            frameBorder="0"
            scrolling="no"
            loading="lazy"
            title="Posts from Instagram"
          ></iframe>
        </section>
        <div className={styles.contactContainer}>
          <section className={contactStyles.contactSection}>
            <h2 className={contactStyles.contactUs}>Hours</h2>
            <section className={styles.hoursContainer}>
              <div className={styles.hoursSection}>
                <p className={styles.hours}>Tuesday-Saturday:</p>
                <p className={styles.hours}>1 pm - 9 pm</p>
              </div>
              <div className={styles.hoursSection}>
                <p className={styles.hours}>Sunday:</p>
                <p className={styles.hours}>12 pm - 6 pm</p>
              </div>
              <div className={styles.hoursSection}>
                <p className={styles.hours}>Monday:</p>
                <p className={styles.hours}>By appointment</p>
              </div>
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
            <a
              href="https://www.instagram.com/legacytattoochicago/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                className={styles.igLogo}
                src={instagramIcon.src}
                alt={instagramIcon.alt}
                width={instagramIcon.width}
                height={instagramIcon.height}
              />
            </a>
            <a
              href="https://www.facebook.com/legacytattoochicago/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                className={styles.fbLogo}
                src={facebookIcon.src}
                alt={facebookIcon.alt}
                width={facebookIcon.width}
                height={facebookIcon.height}
              />
            </a>
          </section>
          <div className={styles.break}></div>
          <ContactForm />
        </div>
      </main>
      <footer className={styles.footer}>
        <p className={styles.footerName}>Legacy Tattoo Chicago</p>
        <p className={styles.footerAddress}>2828 N. Milwaukee Ave.</p>
        <a className={styles.footerPhone} href="tel:+17736979793">
          773.697.9793
        </a>
        <div className={styles.footerBreak}></div>
        <p className={styles.footerCopyright}>
          Site by{" "}
          <a
            className={styles.footerCredit}
            href="https://3dwebdev.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            3D Web Dev
          </a>{" "}
          copyright {year}
        </p>
      </footer>
    </div>
  );
}
