// @vitest-environment jsdom
// Tests the portfolio's thumbnails and viewer in a browser-like DOM: a thumbnail opens its photo,
// next and previous wrap around, the arrow keys step through, and Close shuts the viewer.
// jsdom has no showModal() or close() on <dialog>, so they are filled in to set and clear its
// open attribute as a browser does, and no IntersectionObserver (the column's scroll reveal), so
// an inert one stands in. Nothing of our own is mocked.
import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

import Portfolio from "./Portfolio";

const PHOTOS = ["first", "second", "third"].map((name) => ({
  src: `https://res.cloudinary.com/dzpne110u/image/upload/v1/3dwd/legacytattoochicago/staff/${name}.png`,
  width: 800,
  height: 1000,
  altText: `the ${name} tattoo`,
  caption: null,
  thumbnail: null,
  mobile: null,
}));

beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function showModal() {
    this.setAttribute("open", "");
  };
  HTMLDialogElement.prototype.close = function close() {
    this.removeAttribute("open");
  };
});

beforeEach(() => {
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      observe() {}
      disconnect() {}
    },
  );
});

function openThumbnail(number) {
  fireEvent.click(
    screen.getByRole("button", { name: new RegExp(`^View photo ${number} `) }),
  );
}

function viewerPhotoAlt() {
  const dialog = screen.getByRole("dialog");
  return within(dialog).getByRole("img").getAttribute("alt");
}

describe("Portfolio", () => {
  it("opens the viewer on the thumbnail's photo", () => {
    render(<Portfolio photos={PHOTOS} />);

    openThumbnail(2);

    expect(screen.getByRole("dialog").open).toBe(true);
    expect(viewerPhotoAlt()).toBe("the second tattoo");
  });

  it("wraps from the last photo to the first, and from the first to the last", () => {
    render(<Portfolio photos={PHOTOS} />);
    openThumbnail(3);

    fireEvent.click(screen.getByRole("button", { name: "Next photo" }));
    const afterNext = viewerPhotoAlt();
    fireEvent.click(screen.getByRole("button", { name: "Previous photo" }));

    expect(afterNext).toBe("the first tattoo");
    expect(viewerPhotoAlt()).toBe("the third tattoo");
  });

  it("steps through the photos with the arrow keys", () => {
    render(<Portfolio photos={PHOTOS} />);
    openThumbnail(1);

    fireEvent.keyDown(screen.getByRole("dialog"), { key: "ArrowRight" });
    const afterRight = viewerPhotoAlt();
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "ArrowLeft" });

    expect(afterRight).toBe("the second tattoo");
    expect(viewerPhotoAlt()).toBe("the first tattoo");
  });

  it("closes the viewer with the Close button", () => {
    render(<Portfolio photos={PHOTOS} />);
    openThumbnail(1);

    fireEvent.click(screen.getByRole("button", { name: "Close" }));

    expect(screen.getByRole("dialog", { hidden: true }).open).toBe(false);
  });
});
