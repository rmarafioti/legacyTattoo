// The site's contact form: name, email, phone, artist, preferred day and message. The artists are
// the names of the CMS's staff profiles, given by the home page. Checks the fields in the browser,
// sends them through the CMS with the sendContactMessage Server Action (docs/cms/contact.md), then
// shows the success modal. A hidden honeypot field catches bots on the server.
"use client";

import { useRef, useState } from "react";

import FormModal from "./FormModal";
import {
  CONTACT_EXTRAS,
  NO_PREFERENCE,
  PREFERRED_DAYS,
} from "@/app/_data/contactOptions";
import { CONTACT_FORM_ID } from "@/app/_data/site";
import { useModal } from "@/app/_hooks/useModal";
import { formatPhone } from "@/app/_lib/formatPhone";
import { sendContactMessage } from "@/app/_lib/sendContactMessage";
import {
  hasErrors,
  validateContactMessage,
} from "@/app/_lib/validateContactMessage";

import styles from "@/app/_styling/contact_form.module.css";

const EMPTY_MESSAGE = {
  name: "",
  email: "",
  phone: "",
  artist: "",
  preferredDay: "",
  message: "",
};
const NO_ERRORS = {};
// The order the field errors are listed in.
const ERROR_FIELDS = [
  "name",
  "email",
  "phone",
  "artist",
  "preferredDay",
  "message",
];
// The CMS names a field error by its path in what was sent: the form's own questions are
// extras.N.value, in CONTACT_EXTRAS' order.
const CMS_ERROR_FIELDS = {
  name: "name",
  email: "email",
  message: "message",
  ...Object.fromEntries(
    CONTACT_EXTRAS.map(({ field }, index) => [`extras.${index}.value`, field]),
  ),
};

// The CMS's field errors as the form's own, or null when none of them is a field the visitor
// can fix (then the form shows its failure message).
function formErrors(cmsFields) {
  const errors = {};
  for (const [path, message] of Object.entries(cmsFields ?? {})) {
    const field = CMS_ERROR_FIELDS[path];
    if (field) errors[field] = message;
  }
  return hasErrors(errors) ? errors : null;
}

// artists: the shop's artists' names, in the site owner's order.
export default function ContactForm({ artists }) {
  const formRef = useRef(null);
  const [formValues, setFormValues] = useState(EMPTY_MESSAGE);
  const [validationError, setValidationError] = useState(NO_ERRORS);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSendFailed, setHasSendFailed] = useState(false);
  const { isOpen, openModal, closeModal } = useModal();

  // No Preference, then the CMS's artists.
  const artistChoices = [NO_PREFERENCE, ...artists];

  function handleInputChange(event) {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  }

  function handlePhoneChange(event) {
    const value = formatPhone(event.target.value);
    setFormValues((prev) => ({ ...prev, phone: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const errors = validateContactMessage(formValues);
    setValidationError(errors);
    if (hasErrors(errors)) return;

    setIsLoading(true);
    setHasSendFailed(false);
    let result;
    try {
      result = await sendContactMessage(new FormData(formRef.current));
    } catch {
      // The server couldn't be reached (the visitor went offline): a failed send.
      result = { isSent: false };
    }
    setIsLoading(false);

    if (!result.isSent) {
      const cmsErrors = formErrors(result.fields);
      if (cmsErrors) setValidationError(cmsErrors);
      else setHasSendFailed(true);
      return;
    }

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
          name="name"
          autoComplete="name"
          value={formValues.name}
          onChange={handleInputChange}
        />
        <label className={styles.label} htmlFor="contact-email">
          Email:
        </label>
        <input
          id="contact-email"
          className={styles.form}
          type="email"
          name="email"
          autoComplete="email"
          value={formValues.email}
          onChange={handleInputChange}
        />
        <label className={styles.label} htmlFor="contact-phone">
          Phone:
        </label>
        <input
          id="contact-phone"
          className={styles.form}
          type="tel"
          name="phone"
          autoComplete="tel-national"
          placeholder="(XXX) XXX-XXXX"
          value={formValues.phone}
          onChange={handlePhoneChange}
        />
        <label className={styles.label} htmlFor="contact-artist">
          Choose An Artist:
        </label>
        <select
          id="contact-artist"
          className={styles.form}
          name="artist"
          value={formValues.artist}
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
          name="preferredDay"
          value={formValues.preferredDay}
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
          name="message"
          value={formValues.message}
          onChange={handleInputChange}
        />
        {/* The honeypot: hidden from people and skipped by the keyboard, so only a bot fills
            it. Named so browser autofill has no category for it (docs/cms/contact.md). */}
        <input
          className={styles.honeypot}
          type="text"
          name="contactCode"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          defaultValue=""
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
