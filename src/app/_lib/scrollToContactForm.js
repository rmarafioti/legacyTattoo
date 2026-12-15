// Scrolls smoothly down to the contact form on the home page. Used by the Contact Us button and by
// the navbar's Contact link when the visitor is already on the home page.
import { CONTACT_FORM_ID } from "@/app/_data/site";

// A short pause before scrolling, so a menu that is closing (the navbar's hamburger) is out of the
// way first.
const SCROLL_DELAY_MS = 200;

export function scrollToContactForm() {
  setTimeout(() => {
    document
      .getElementById(CONTACT_FORM_ID)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, SCROLL_DELAY_MS);
}
