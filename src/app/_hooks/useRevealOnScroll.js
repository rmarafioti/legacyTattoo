// Whether an element has scrolled into view, for a slide-up fade-in. Once it has been seen it
// stays revealed. Ported from Estudio Castelo's useVisibility.
import { useEffect, useRef, useState } from "react";

// How long after mounting to keep checking by hand (see below), in milliseconds.
const POLL_DURATION = 1500;

export function useRevealOnScroll(threshold = 0.1) {
  const ref = useRef(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    let frameId;
    let isSettled = false;

    function reveal() {
      setIsRevealed(true);
      isSettled = true;
    }

    // Some mobile Safari versions don't fire IntersectionObserver's first callback until the
    // visitor scrolls or resizes, so an element already on screen would stay hidden. For the
    // first moments after mounting, check its position by hand on every frame. A hidden
    // element (display: none, as above 667px) measures as zero height, so it never counts.
    const start = performance.now();
    function poll(now) {
      if (isSettled) return;
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        reveal();
        return;
      }
      if (now - start < POLL_DURATION) frameId = requestAnimationFrame(poll);
    }
    frameId = requestAnimationFrame(poll);

    // Anything further down is revealed as it scrolls into view.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) reveal();
      },
      { threshold },
    );
    observer.observe(node);

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
    };
  }, [threshold]);

  return [ref, isRevealed];
}
