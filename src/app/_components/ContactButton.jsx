// The Contact Us button under the phone number (shown on narrow screens only): scrolls smoothly
// down to the contact form.
"use client";

import { scrollToContactForm } from "@/app/_lib/scrollToContactForm";

import styles from "@/app/_styling/contact_form.module.css";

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
