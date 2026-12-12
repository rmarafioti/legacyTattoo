// A wrapper that slides its content up and fades it in as it scrolls into view, on phones only
// (reveal.module.css): the portfolio's photos in their column, and the cards on Our Artists.
// A client island; what it wraps can still be rendered on the server.
"use client";

import { useRevealOnScroll } from "@/app/_hooks/useRevealOnScroll";

import styles from "@/app/_styling/reveal.module.css";

export default function RevealOnScroll({
  as: Tag = "div",
  className = "",
  children,
}) {
  const [ref, isRevealed] = useRevealOnScroll();

  const classes = [className, styles.reveal, isRevealed && styles.revealed]
    .filter(Boolean)
    .join(" ");

  return (
    <Tag ref={ref} className={classes}>
      {children}
    </Tag>
  );
}
