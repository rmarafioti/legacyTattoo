// Tests for buildSitemap: the site's pages alone, and each artist's page after them, in order.
import { describe, expect, it } from "vitest";

import { buildSitemap } from "./buildSitemap";

const SITE_URL = "https://www.example.com";

const PAGES = [
  { url: "https://www.example.com/" },
  { url: "https://www.example.com/artists" },
];

// A PublicStaffProfileSummary as docs/cms/staff-profiles.md shapes it.
function makeProfile(overrides = {}) {
  return {
    id: "profile-1",
    slug: "jess-rivera",
    name: "Jess Rivera",
    photo: null,
    links: [],
    ...overrides,
  };
}

describe("buildSitemap", () => {
  it("lists only the site's pages when there are no artists", () => {
    const entries = buildSitemap({ profiles: [], siteUrl: SITE_URL });

    expect(entries).toEqual(PAGES);
  });

  it("lists each artist's page after the site's pages, in order", () => {
    const profiles = [
      makeProfile({ id: "profile-2", slug: "sam-lee", name: "Sam Lee" }),
      makeProfile(),
    ];

    const entries = buildSitemap({ profiles, siteUrl: SITE_URL });

    expect(entries).toEqual([
      ...PAGES,
      { url: "https://www.example.com/artists/sam-lee" },
      { url: "https://www.example.com/artists/jess-rivera" },
    ]);
  });
});
