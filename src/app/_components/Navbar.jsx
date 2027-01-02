// The navbar on every page, fixed at the top: the Legacy Tattoo mark (the home link), Our Artists
// (with a dropdown of every artist, ArtistsMenu.jsx), Contact (the contact form on the home page)
// and the accessibility menu. On narrow screens the mark and the accessibility button stay in the
// bar, and Our Artists and Contact move into a hamburger menu. The links take Remove Font Style
// from AppWrapper, but not Font Size: the bar stays the same size at every step. On the home page,
// the mark slides back to the top and Contact slides down to the form; from another page they
// open the home page at its top or at the form.
"use client";

import { useCallback, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import ArtistsMenu from "@/app/_components/ArtistsMenu";
import { CONTACT_FORM_ID } from "@/app/_data/site";
import { useContactFormInView } from "@/app/_hooks/useContactFormInView";
import { useDismiss } from "@/app/_hooks/useDismiss";
import { scrollToContactForm } from "@/app/_lib/scrollToContactForm";
import { sitePathname } from "@/app/_lib/sitePathname";

import styles from "@/app/_styling/navbar.module.css";
import slide from "@/app/_styling/slide.module.css";

export default function Navbar({ artists, fontClassName, accessMenu }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  // "/index" on a regenerated home page reads as "/" (sitePathname.js).
  const pathname = sitePathname(usePathname());
  const navRef = useRef(null);
  const menuButtonRef = useRef(null);

  // Escape or a click outside the navbar closes the hamburger; after Escape the focus returns to
  // the hamburger button.
  const dismissMenu = useCallback((cause) => {
    setIsMenuOpen(false);
    if (cause === "escape") menuButtonRef.current?.focus();
  }, []);
  useDismiss(navRef, isMenuOpen, dismissMenu);

  // On the home page the mark is gold, and Contact is underlined too while the contact form is on
  // screen (until Contact becomes its own page).
  const isHome = pathname === "/";
  const isContactInView = useContactFormInView(isHome);

  // The current page's link is marked for screen readers, and in gold: the mark turns gold, a link
  // gets a gold line.
  function currentPage(href) {
    return pathname === href ? "page" : undefined;
  }

  function closeMenu() {
    setIsMenuOpen(false);
  }

  // Already on the home page: a link to the same page doesn't scroll, so slide back to the top.
  function handleHomeClick(event) {
    closeMenu();
    if (pathname !== "/") return;
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Already on the home page: skip the jump to #contactform and slide down to the form instead.
  function handleContactClick(event) {
    closeMenu();
    if (pathname !== "/") return;
    event.preventDefault();
    scrollToContactForm();
  }

  return (
    <nav ref={navRef} aria-label="Main" className={styles.navbar}>
      <div className={`${styles.links} ${fontClassName ?? ""}`}>
        <Link
          href="/"
          className={styles.homeMark}
          aria-current={currentPage("/")}
          onClick={handleHomeClick}
        >
          {/* The space is for the link's name, "Legacy Tattoo": the words sit on two lines. */}
          Legacy <span className={styles.homeMarkWord}>Tattoo</span>
        </Link>
        {/* On phones the hamburger's panel, sliding down when opened (slide.module.css); on
            wider screens it steps aside and the links sit in the bar. */}
        <div
          className={`${styles.menuPanel} ${slide.slideDown} ${isMenuOpen ? slide.open : ""}`}
        >
          <ul id="nav-menu" className={`${styles.menu} ${slide.slideContent}`}>
            <ArtistsMenu
              artists={artists}
              currentPage={currentPage}
              isInArtists={pathname.startsWith("/artists")}
              onNavigate={closeMenu}
            />
            <li>
              <Link
                href={`/#${CONTACT_FORM_ID}`}
                className={styles.link}
                aria-current={isContactInView ? "location" : undefined}
                onClick={handleContactClick}
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className={styles.controls}>
        {accessMenu}
        <button
          ref={menuButtonRef}
          type="button"
          className={styles.menuButton}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="nav-menu"
        >
          {/* Three bars that morph into an X when the menu opens (navbar.module.css). */}
          <span
            className={`${styles.bars} ${isMenuOpen ? styles.barsOpen : ""}`}
            aria-hidden="true"
          >
            <span className={styles.bar} />
            <span className={styles.bar} />
            <span className={styles.bar} />
          </span>
        </button>
      </div>
    </nav>
  );
}
