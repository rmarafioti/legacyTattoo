// The navbar's Our Artists item: the link to /artists, and an arrow that opens a list of every
// artist, each linking to their own page. On desktop with a mouse the list slides down on hover
// (in CSS, navbar.module.css), and the arrow is how the keyboard opens it; in the hamburger menu
// a tap on the arrow slides it open. Escape, a click outside (useDismiss) or choosing an artist
// closes it.
"use client";

import { useCallback, useRef, useState } from "react";
import Link from "next/link";
import { FaChevronDown } from "react-icons/fa6";

import { useDismiss } from "@/app/_hooks/useDismiss";

import styles from "@/app/_styling/navbar.module.css";
import slide from "@/app/_styling/slide.module.css";

// currentPage(href): the navbar's aria-current value for a link ("page" on the page it opens).
// isInArtists: true on /artists and every artist's page, so Our Artists is marked current there too.
export default function ArtistsMenu({
  artists,
  currentPage,
  isInArtists,
  onNavigate,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const itemRef = useRef(null);
  const buttonRef = useRef(null);

  // Escape or a click outside closes the list; after Escape the focus returns to the arrow.
  const close = useCallback((cause) => {
    setIsOpen(false);
    if (cause === "escape") buttonRef.current?.focus();
  }, []);
  useDismiss(itemRef, isOpen, close);

  const hasArtists = artists.length > 0;
  // "page" on /artists itself; on an artist's page, "true": the current section.
  const artistsCurrent =
    currentPage("/artists") ?? (isInArtists ? "true" : undefined);

  // Choosing a link closes the list, and the hamburger menu with it.
  function handleNavigate() {
    setIsOpen(false);
    onNavigate();
  }

  return (
    <li ref={itemRef} className={`${styles.artistsItem} ${slide.openOnHover}`}>
      <Link
        href="/artists"
        className={styles.link}
        aria-current={artistsCurrent}
        onClick={handleNavigate}
      >
        Our Artists
      </Link>
      {hasArtists && (
        <>
          <button
            ref={buttonRef}
            type="button"
            className={`${styles.arrowButton} ${isOpen ? styles.arrowOpen : ""}`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Show the artists"
            aria-expanded={isOpen}
            aria-controls="artists-menu"
          >
            <FaChevronDown aria-hidden="true" />
          </button>
          {/* The wrapper slides; the list inside it holds the links. */}
          <div
            id="artists-menu"
            className={`${styles.dropdown} ${slide.slideDown} ${isOpen ? slide.open : ""}`}
          >
            <ul className={`${styles.dropdownList} ${slide.slideContent}`}>
              {artists.map((artist) => {
                const href = `/artists/${artist.slug}`;
                return (
                  <li key={artist.slug}>
                    <Link
                      href={href}
                      className={styles.link}
                      aria-current={currentPage(href)}
                      onClick={handleNavigate}
                    >
                      {artist.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </>
      )}
    </li>
  );
}
