// The contact form's success modal, shown after a message is sent. It fades in when it opens and
// closes with its close button or Escape.
"use client";

import styles from "@/app/_styling/form_modal.module.css";

export default function FormModal({ isOpen, closeModal }) {
  if (!isOpen) return null;

  function handleKeyDown(event) {
    if (event.key === "Escape") closeModal();
  }

  return (
    <div
      className={styles.modal}
      role="dialog"
      aria-modal="true"
      aria-labelledby="form-modal-heading"
      onKeyDown={handleKeyDown}
    >
      <div className={styles.modalContent}>
        <h2 id="form-modal-heading" className={styles.modalHeader}>
          Message Sent!
        </h2>
        <p className={styles.modalSubHeader}>
          We will be in touch and hope to see you for your next tattoo
        </p>
        <button
          type="button"
          className={styles.modalButton}
          onClick={closeModal}
          autoFocus
        >
          close
        </button>
      </div>
    </div>
  );
}
