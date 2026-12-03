// This website's published staff profiles from the Headless CMS, in the site owner's order, for
// the team page. Server Components only.
import { cmsFetch } from "./cmsFetch";

export function getStaffProfiles() {
  return cmsFetch("/api/public/staffProfiles", {
    tag: "staffProfiles",
    empty: [],
  });
}
