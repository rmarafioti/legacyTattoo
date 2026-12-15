// The portfolio viewer's state: open or closed (useModal) and the current photo. Next and previous
// wrap around, so the last photo leads back to the first.
import { useState } from "react";

import { useModal } from "@/app/_hooks/useModal";

export function usePortfolioViewer(photos) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { isOpen, openModal, closeModal } = useModal();

  const currentPhoto = photos[currentIndex];

  function openViewer(index) {
    setCurrentIndex(index);
    openModal();
  }

  function showNext() {
    setCurrentIndex((index) => (index + 1) % photos.length);
  }

  function showPrevious() {
    setCurrentIndex((index) => (index - 1 + photos.length) % photos.length);
  }

  return {
    currentPhoto,
    isOpen,
    openViewer,
    closeViewer: closeModal,
    showNext,
    showPrevious,
  };
}
