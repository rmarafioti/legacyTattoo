// One of this website's published staff profiles from the Headless CMS, by its slug, or null when
// there is none. Server Components only.
import { cmsFetch } from "./cmsFetch";

export function getStaffProfile(slug) {
  return cmsFetch(`/api/public/staffProfiles/${slug}`, {
    tag: "staffProfiles",
    empty: null,
    notFound: null,
  });
}
