// Tests for getStaffProfile: its wiring to cmsFetch (the path with the slug, its tag, its empty
// value and its notFound value).
import { describe, expect, it, vi } from "vitest";

import { mockFetch } from "@/test/helpers";
import { getStaffProfile } from "./getStaffProfile";

describe("getStaffProfile", () => {
  it("fetches /api/public/staffProfiles/:slug tagged staffProfiles", async () => {
    vi.stubEnv("HEADLESS_CMS_API_URL", "https://cms.test");
    vi.stubEnv("HEADLESS_CMS_API_KEY", "test-api-key");
    const fetchMock = mockFetch({ body: { data: { name: "Jess Rivera" } } });

    await getStaffProfile("jess-rivera");

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://cms.test/api/public/staffProfiles/jess-rivera");
    expect(init.next.tags).toEqual(["cms", "staffProfiles"]);
  });

  it("returns null when the CMS answers 404", async () => {
    vi.stubEnv("HEADLESS_CMS_API_URL", "https://cms.test");
    vi.stubEnv("HEADLESS_CMS_API_KEY", "test-api-key");
    mockFetch({
      status: 404,
      body: { error: { message: "Staff profile not found." } },
    });

    const result = await getStaffProfile("a-draft");

    expect(result).toBeNull();
  });

  it("returns null without calling fetch when HEADLESS_CMS_API_URL is unset", async () => {
    const fetchMock = mockFetch({ body: { data: {} } });

    const result = await getStaffProfile("jess-rivera");

    expect(result).toBeNull();
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
