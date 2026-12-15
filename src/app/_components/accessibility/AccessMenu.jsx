// The accessibility menu: Theme, Remove Font Style and Font Size (four steps), with Reset. Every
// control is a real button, so the menu works by keyboard. The settings live in AppWrapper. The
// panel slides in to the left from the right edge (slide.module.css), and closes with its X, on
// Escape or on a click outside it (useDismiss).
"use client";

import { useCallback, useRef, useState } from "react";
import { FaCircle, FaMinus, FaPlus, FaXmark } from "react-icons/fa6";
import { IoAccessibility } from "react-icons/io5";

import Toggle from "./Toggle";
import { useDismiss } from "@/app/_hooks/useDismiss";
import { FONT_SIZE_LEVELS } from "@/app/_lib/accessibilitySettings";

import styles from "@/app/_styling/access_menu.module.css";
import slide from "@/app/_styling/slide.module.css";

const FONT_SIZE_STEP = 0.5;

export default function AccessMenu({
  isThemeDark,
  isRemoveFontStyle,
  fontSizeAdjust,
  toggleTheme,
  toggleRemoveFontStyle,
  adjustFontSize,
  resetSettings,
}) {
  const [isMenuVisible, setIsMenuVisible] = useState(false);
  const wrapperRef = useRef(null);
  const openButtonRef = useRef(null);

  // Escape or a click outside closes the panel; after Escape the focus returns to its button.
  const closeMenu = useCallback((cause) => {
    setIsMenuVisible(false);
    if (cause === "escape") openButtonRef.current?.focus();
  }, []);
  useDismiss(wrapperRef, isMenuVisible, closeMenu);

  return (
    // The button and the panel together: what counts as inside the menu. No box of its own.
    <div ref={wrapperRef} className={styles.accessControl}>
      <button
        ref={openButtonRef}
        type="button"
        className={styles.accessIcon}
        onClick={() => setIsMenuVisible(true)}
        aria-label="Open accessibility menu"
        aria-expanded={isMenuVisible}
        aria-controls="access-menu"
      >
        <IoAccessibility aria-hidden="true" />
      </button>

      {/* Always in the page, so it can slide in to the left; while closed it is hidden and its
          controls can't be reached (slide.module.css). */}
      <menu
        id="access-menu"
        className={`${styles.accessMenu} ${slide.slideLeft} ${isMenuVisible ? slide.open : ""}`}
      >
        <div className={styles.headerSection}>
          <p className={styles.menuHeader}>Accessibility Menu</p>
          <button
            type="button"
            className={`${styles.iconButton} ${styles.closeButton}`}
            onClick={() => setIsMenuVisible(false)}
            aria-label="Close accessibility menu"
          >
            <FaXmark aria-hidden="true" />
          </button>
        </div>
        <article>
          <div className={styles.controlSection}>
            <p className={styles.controlItem}>Theme</p>
            <div className={styles.controlItem}>
              <Toggle
                label="Dark theme"
                onToggle={toggleTheme}
                isToggled={isThemeDark}
              />
            </div>
          </div>
          <div className={styles.controlSection}>
            <p className={styles.controlItem}>Remove Font Style</p>
            <div className={styles.controlItem}>
              <Toggle
                label="Remove font style"
                onToggle={toggleRemoveFontStyle}
                isToggled={isRemoveFontStyle}
              />
            </div>
          </div>
          <div className={styles.controlSection}>
            <p className={styles.controlItem}>Font Size</p>
            <div className={styles.resizingContainer}>
              <button
                type="button"
                className={styles.iconButton}
                onClick={() => adjustFontSize(-FONT_SIZE_STEP)}
                aria-label="Decrease font size"
              >
                <FaMinus aria-hidden="true" />
              </button>
              <div className={styles.indicators} aria-hidden="true">
                {FONT_SIZE_LEVELS.map((level) => (
                  <FaCircle
                    key={level}
                    className={`${styles.indicator} ${
                      fontSizeAdjust === level ? styles.active : ""
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                className={styles.iconButton}
                onClick={() => adjustFontSize(FONT_SIZE_STEP)}
                aria-label="Increase font size"
              >
                <FaPlus aria-hidden="true" />
              </button>
            </div>
          </div>
        </article>
        <button
          type="button"
          className={styles.resetButton}
          onClick={resetSettings}
        >
          Reset
        </button>
      </menu>
    </div>
  );
}
