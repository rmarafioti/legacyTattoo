// @vitest-environment jsdom
// Tests the navbar's Our Artists dropdown in a browser-like DOM: it starts closed, the arrow opens
// it with a link to each artist's page, Escape closes it and returns the focus to the arrow, a
// click outside closes it, choosing an artist closes it (and the hamburger, through onNavigate),
// with no artists there is no arrow, and on an artist's page Our Artists is marked current. The
// hover opening and the current page's gold line are CSS, checked by hand.
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import ArtistsMenu from "./ArtistsMenu";

const ARTISTS = [
  { name: "Amanda", slug: "amanda" },
  { name: "Nadia", slug: "nadia" },
];

function renderMenu(artists = ARTISTS, onNavigate = vi.fn(), isInArtists) {
  render(
    <ul>
      <ArtistsMenu
        artists={artists}
        currentPage={() => undefined}
        isInArtists={isInArtists}
        onNavigate={onNavigate}
      />
    </ul>,
  );
  return onNavigate;
}

function arrow() {
  return screen.getByRole("button", { name: "Show the artists" });
}

describe("ArtistsMenu", () => {
  it("starts closed", () => {
    renderMenu();

    expect(arrow().getAttribute("aria-expanded")).toBe("false");
  });

  it("opens with the arrow, linking to each artist's page", () => {
    renderMenu();

    fireEvent.click(arrow());

    expect(arrow().getAttribute("aria-expanded")).toBe("true");
    expect(
      screen.getByRole("link", { name: "Amanda" }).getAttribute("href"),
    ).toBe("/artists/amanda");
    expect(
      screen.getByRole("link", { name: "Nadia" }).getAttribute("href"),
    ).toBe("/artists/nadia");
  });

  it("closes on Escape and returns the focus to the arrow", () => {
    renderMenu();
    fireEvent.click(arrow());
    screen.getByRole("link", { name: "Amanda" }).focus();

    fireEvent.keyDown(screen.getByRole("link", { name: "Amanda" }), {
      key: "Escape",
    });

    expect(arrow().getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(arrow());
  });

  it("closes on a click outside it", () => {
    renderMenu();
    fireEvent.click(arrow());

    fireEvent.pointerDown(document.body);

    expect(arrow().getAttribute("aria-expanded")).toBe("false");
  });

  it("closes, and closes the hamburger, when an artist is chosen", () => {
    const onNavigate = renderMenu();
    fireEvent.click(arrow());

    fireEvent.click(screen.getByRole("link", { name: "Nadia" }));

    expect(arrow().getAttribute("aria-expanded")).toBe("false");
    expect(onNavigate).toHaveBeenCalledOnce();
  });

  it("has no arrow when there are no artists", () => {
    renderMenu([]);

    expect(
      screen.queryByRole("button", { name: "Show the artists" }),
    ).toBeNull();
  });

  it("marks Our Artists as current on an artist's page", () => {
    renderMenu(ARTISTS, vi.fn(), true);

    expect(
      screen
        .getByRole("link", { name: "Our Artists" })
        .getAttribute("aria-current"),
    ).toBe("true");
  });
});
