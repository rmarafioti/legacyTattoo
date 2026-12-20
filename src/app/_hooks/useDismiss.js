// Closes an open menu the way every menu on the site closes: on Escape, or on a click or tap
// outside it. Used by the navbar's hamburger, its artist dropdown and the accessibility menu.
// The listeners are added only while the menu is open.
//
// ref: the element that counts as the menu, its open button included, so a tap on the button
// toggles rather than closing and reopening. Escape is heard on that element, so it works while
// the focus is in the menu or on its button, and it closes one menu at a time: the artist
// dropdown inside the hamburger closes first, and stops the key there.
// onClose: called with "escape" or "outside", so a menu can return the focus to its button after
// Escape.
import { useEffect } from "react";

export function useDismiss(ref, isOpen, onClose) {
  useEffect(() => {
    const element = ref.current;
    if (!isOpen || !element) return;

    function handlePointerDown(event) {
      if (!element.contains(event.target)) onClose("outside");
    }

    function handleKeyDown(event) {
      if (event.key !== "Escape") return;
      event.stopPropagation();
      onClose("escape");
    }

    document.addEventListener("pointerdown", handlePointerDown);
    element.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      element.removeEventListener("keydown", handleKeyDown);
    };
  }, [ref, isOpen, onClose]);
}
