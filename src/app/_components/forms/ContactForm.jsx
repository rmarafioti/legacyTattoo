// The site's contact form: name, email, phone, artist, preferred day and message. The artists are
// the names of the CMS's staff profiles, given by the home page. Checks the fields in the browser, sends them with EmailJS, then shows the success modal.
//
// EmailJS sends from the browser with its ids inline: the one standing exception to the
// template's "never send the contact form from the browser" rule, until the client agrees to move
// the form to the CMS at onboarding (CLAUDE.md).
"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

import FormModal from "./FormModal";
import {
  NO_PREFERENCE,
  PREFERRED_DAYS,
  UNPUBLISHED_ARTISTS,
} from "@/app/_data/contactOptions";
import { CONTACT_FORM_ID } from "@/app/_data/site";
import { useModal } from "@/app/_hooks/useModal";
import { formatPhone } from "@/app/_lib/formatPhone";
import {
  hasErrors,
  validateContactMessage,
} from "@/app/_lib/validateContactMessage";

import styles from "@/app/_styling/contact_form.module.css";

// The EmailJS service, template and public key. The field names below are the template's
// variables, so they must not change.
const EMAILJS_SERVICE_ID = "Patdoh-fibtuj-dykpo4";
const EMAILJS_TEMPLATE_ID = "template_n87aapr";
const EMAILJS_PUBLIC_KEY = "P56-RKtiP9eSdHIHL";

const EMPTY_MESSAGE = {
  user_name: "",
  user_email: "",
  user_phone: "",
  artist_choice: "",
  date_choice: "",
  user_message: "",
};
const NO_ERRORS = {};
// The order the field errors are listed in.
const ERROR_FIELDS = [
  "user_name",
  "user_email",
  "user_phone",
  "artist_choice",
  "date_choice",
  "user_message",
];

// artists: the shop's artists' names, in the site owner's order.
export default function ContactForm({ artists }) {
  const formRef = useRef(null);
  const [formValues, setFormValues] = useState(EMPTY_MESSAGE);
  const [validationError, setValidationError] = useState(NO_ERRORS);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSendFailed, setHasSendFailed] = useState(false);
  const { isOpen, openModal, closeModal } = useModal();

  // No Preference, the CMS's artists, then the unpublished ones the CMS doesn't list yet.
  const artistChoices = [
    NO_PREFERENCE,
    ...artists,
    ...UNPUBLISHED_ARTISTS.filter((name) => !artists.includes(name)),
  ];

  function handleInputChange(event) {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  }

  function handlePhoneChange(event) {
    const value = formatPhone(event.target.value);
    setFormValues((prev) => ({ ...prev, user_phone: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const errors = validateContactMessage(formValues);
    setValidationError(errors);
    if (hasErrors(errors)) return;

    setIsLoading(true);
    setHasSendFailed(false);
    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY,
      );
    } catch {
      setIsLoading(false);
      setHasSendFailed(true);
      return;
    }

    setIsLoading(false);
    setFormValues(EMPTY_MESSAGE);
    openModal();
  }

  return (
    <div className={styles.contactSection} id={CONTACT_FORM_ID}>
      <h3 className={styles.contactUs}>Contact Us</h3>
      <p className={styles.contactUsSub}>
        Request an appointment with one of our artists.
      </p>
      <form
        className={styles.contactForm}
        ref={formRef}
        onSubmit={handleSubmit}
      >
        <label className={styles.label} htmlFor="contact-name">
          Name:
        </label>
        <input
          id="contact-name"
          className={styles.form}
          type="text"
          name="user_name"
          autoComplete="name"
          value={formValues.user_name}
          onChange={handleInputChange}
        />
        <label className={styles.label} htmlFor="contact-email">
          Email:
        </label>
        <input
          id="contact-email"
          className={styles.form}
          type="email"
          name="user_email"
          autoComplete="email"
          value={formValues.user_email}
          onChange={handleInputChange}
        />
        <label className={styles.label} htmlFor="contact-phone">
          Phone:
        </label>
        <input
          id="contact-phone"
          className={styles.form}
          type="tel"
          name="user_phone"
          autoComplete="tel-national"
          placeholder="(XXX) XXX-XXXX"
          value={formValues.user_phone}
          onChange={handlePhoneChange}
        />
        <label className={styles.label} htmlFor="contact-artist">
          Choose An Artist:
        </label>
        <select
          id="contact-artist"
          className={styles.form}
          name="artist_choice"
          value={formValues.artist_choice}
          onChange={handleInputChange}
        >
          <option value="">Artist of choice</option>
          {artistChoices.map((artist) => (
            <option key={artist} value={artist}>
              {artist}
            </option>
          ))}
        </select>
        <label className={styles.label} htmlFor="contact-day">
          I Would Like to Get Tattooed:
        </label>
        <select
          id="contact-day"
          className={styles.form}
          name="date_choice"
          value={formValues.date_choice}
          onChange={handleInputChange}
        >
          <option value="">Day of choice</option>
          {PREFERRED_DAYS.map((day) => (
            <option key={day} value={day}>
              {day}
            </option>
          ))}
        </select>
        <label className={styles.label} htmlFor="contact-message">
          Additional information:
        </label>
        <textarea
          id="contact-message"
          className={styles.messageForm}
          name="user_message"
          value={formValues.user_message}
          onChange={handleInputChange}
        />
        <input
          className={styles.formSubmit}
          type="submit"
          value={isLoading ? "Sending..." : "Send"}
          disabled={isLoading}
        />

        <div aria-live="polite">
          {ERROR_FIELDS.filter((field) => validationError[field]).map(
            (field) => (
              <p key={field}>*{validationError[field]}*</p>
            ),
          )}
          {hasSendFailed && <p>**Message failed to send. Please try again**</p>}
        </div>
      </form>
      <FormModal isOpen={isOpen} closeModal={closeModal} />
    </div>
  );
}
