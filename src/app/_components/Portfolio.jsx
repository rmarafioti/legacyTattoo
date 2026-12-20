// An artist's portfolio, from their CMS profile (passed in by the page; this island never fetches).
// Wider screens get square thumbnails that open the photo viewer; at 667px and below the full
// photos are listed in a column instead, with no thumbnails or viewer. Both lists are rendered
// and the CSS shows one: a lazy image that isn't displayed is never downloaded. In the column,
// each photo slides up and fades in as it scrolls into view.
"use client";

import Image from "next/image";

import PortfolioViewer from "@/app/_components/PortfolioViewer";
import RevealOnScroll from "@/app/_components/RevealOnScroll";
import { usePortfolioViewer } from "@/app/_hooks/usePortfolioViewer";

import styles from "@/app/_styling/portfolio.module.css";

// One photo in the phone layout's column, revealed as it scrolls into view.
function ColumnPhoto({ photo }) {
  // The mobile crop, or the full photo when the site owner didn't crop one.
  const mobilePhoto = photo.mobile ?? photo;

  return (
    <RevealOnScroll as="li">
      <Image
        src={mobilePhoto.src}
        width={mobilePhoto.width}
        height={mobilePhoto.height}
        alt={photo.altText ?? ""}
        sizes="100vw"
        className={styles.columnPhoto}
      />
      {photo.caption && <p>{photo.caption}</p>}
    </RevealOnScroll>
  );
}

export default function Portfolio({ photos }) {
  const {
    currentPhoto,
    isOpen,
    openViewer,
    closeViewer,
    showNext,
    showPrevious,
  } = usePortfolioViewer(photos);

  return (
    <section className={styles.portfolio} aria-label="Portfolio">
      {/* CMS images have no id, but each photo's src is unique, so it is the key. */}
      <ul className={styles.thumbnails}>
        {photos.map((photo, index) => {
          // The square crop, or the full photo when the site owner didn't crop one.
          const thumbnail = photo.thumbnail ?? photo;
          return (
            <li key={photo.src} className={styles.thumbnailItem}>
              <button
                type="button"
                className={styles.thumbnailButton}
                onClick={() => openViewer(index)}
                aria-label={`View photo ${index + 1} of ${photos.length}${photo.altText ? `: ${photo.altText}` : ""}`}
              >
                <Image
                  src={thumbnail.src}
                  width={thumbnail.width}
                  height={thumbnail.height}
                  // The button's label names the photo.
                  alt=""
                  // A fifth of the profile's width, less the gaps: at most about 160px
                  // (a 300px photo, the gap and a 600px bio).
                  sizes="160px"
                  className={styles.thumbnail}
                />
              </button>
            </li>
          );
        })}
      </ul>

      <ul className={styles.column}>
        {photos.map((photo) => (
          <ColumnPhoto key={photo.src} photo={photo} />
        ))}
      </ul>

      <PortfolioViewer
        photo={currentPhoto}
        isOpen={isOpen}
        onClose={closeViewer}
        onNext={showNext}
        onPrevious={showPrevious}
      />
    </section>
  );
}
