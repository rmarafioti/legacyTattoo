// Whether the home page's contact form (#contactform) is on screen, so the navbar can underline
// Contact in gold while it is. "On screen" means the form reaches the top half of the viewport, so
// the line appears as the form takes over the screen, not when its top edge first peeks in. Only
// watched on the home page; elsewhere it is always false. If Contact becomes its own page, this
// goes and Contact is marked like Our Artists.
import { useEffect, useState } from "react";

import { CONTACT_FORM_ID } from "@/app/_data/site";

export function useContactFormInView(isHome) {
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const form = isHome ? document.getElementById(CONTACT_FORM_ID) : null;
    if (!form) return;

    // A bottom margin of -50% shrinks the viewport to its top half.
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { rootMargin: "0px 0px -50% 0px" },
    );
    observer.observe(form);
    return () => observer.disconnect();
  }, [isHome]);

  return isHome && isInView;
}
