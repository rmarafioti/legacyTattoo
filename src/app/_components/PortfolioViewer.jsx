// The portfolio's viewer on wider screens: one full photo at a time in a modal dialog, with
// close, previous and next buttons, the arrow keys to step through, and the caption when the
// photo has one. showModal() puts the dialog in the browser's top layer, above the fixed navbar.
// The photo sits in a fixed frame, so the buttons around it never move from photo to photo.
"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { FaChevronLeft, FaChevronRight, FaXmark } from "react-icons/fa6";

import styles from "@/app/_styling/portfolio.module.css";

export default function PortfolioViewer({
  photo,
  isOpen,
  onClose,
  onNext,
  onPrevious,
}) {
  const dialogRef = useRef(null);

  // Keep the dialog in step with isOpen. Closing it returns focus to the thumbnail that opened it.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  // Escape closes the dialog itself; route it through onClose so isOpen stays in step.
  function handleCancel(event) {
    event.preventDefault();
    onClose();
  }

  function handleKeyDown(event) {
    if (event.key === "ArrowRight") onNext();
    if (event.key === "ArrowLeft") onPrevious();
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.viewer}
      onCancel={handleCancel}
      onKeyDown={handleKeyDown}
      aria-label="Portfolio photo"
    >
      <div className={styles.viewerRow}>
        {/* First, so it takes the focus when the viewer opens. */}
        <button
          type="button"
          className={styles.viewerClose}
          onClick={onClose}
          aria-label="Close"
        >
          <FaXmark aria-hidden="true" />
        </button>
        <button
          type="button"
          className={styles.viewerArrow}
          onClick={onPrevious}
          aria-label="Previous photo"
        >
          <FaChevronLeft aria-hidden="true" />
        </button>
        <div className={styles.viewerFrame}>
          <Image
            src={photo.src}
            fill
            alt={photo.altText ?? ""}
            // The frame is at most 70% of the screen's width.
            sizes="70vw"
            className={styles.viewerPhoto}
          />
        </div>
        <button
          type="button"
          className={styles.viewerArrow}
          onClick={onNext}
          aria-label="Next photo"
        >
          <FaChevronRight aria-hidden="true" />
        </button>
        {photo.caption && (
          <p className={styles.viewerCaption}>{photo.caption}</p>
        )}
      </div>
    </dialog>
  );
}
