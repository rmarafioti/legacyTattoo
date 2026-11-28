// The Contact Us button under the phone number (shown on narrow screens only): scrolls smoothly
// down to the contact form.
"use client";

import styles from "@/app/_styling/contact_form.module.css";

const SCROLL_DELAY_MS = 200;

function scrollToContactForm() {
  setTimeout(() => {
    document
      .getElementById("contactform")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, SCROLL_DELAY_MS);
}

export default function ContactButton() {
  return (
    <button
      type="button"
      className={styles.contactButton}
      onClick={scrollToContactForm}
    >
      Contact Us
    </button>
  );
}
