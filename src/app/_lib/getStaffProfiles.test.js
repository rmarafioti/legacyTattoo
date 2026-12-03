// Tests for getStaffProfiles: its wiring to cmsFetch (the path, its tag and its empty value).
import { describe, expect, it, vi } from "vitest";

import { mockFetch } from "@/test/helpers";
import { getStaffProfiles } from "./getStaffProfiles";

describe("getStaffProfiles", () => {
  it("fetches /api/public/staffProfiles tagged staffProfiles", async () => {
    vi.stubEnv("HEADLESS_CMS_API_URL", "https://cms.test");
    vi.stubEnv("HEADLESS_CMS_API_KEY", "test-api-key");
    const fetchMock = mockFetch({ body: { data: [] } });

    await getStaffProfiles();

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://cms.test/api/public/staffProfiles");
    expect(init.next.tags).toEqual(["cms", "staffProfiles"]);
  });

  it("returns an empty list without calling fetch when HEADLESS_CMS_API_URL is unset", async () => {
    const fetchMock = mockFetch({ body: { data: [] } });

    const result = await getStaffProfiles();

    expect(result).toEqual([]);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
