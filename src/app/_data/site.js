// The site's own name, description and production URL (the pages' metadata and share cards), the
// shop's name, address, phone, hours and social profiles (the home page, the footer, an artist's
// page, the share cards and the structured data) and the contact form's id, so each is written
// once.

// The browser tab title and the description for search results and shared links.
export const SITE_NAME = "Legacy Tattoo | Chicago";
export const SITE_DESCRIPTION =
  "Legacy Tattoo Chicago: custom tattoos by a crew of talented artists at 2828 N. Milwaukee Ave., Chicago. Meet our artists and book an appointment.";
// The production URL (docs/site.md), with no trailing slash: the domain that serves without a
// redirect.
export const SITE_URL = "https://www.legacytattoochicago.com";

// The shop's name as written in prose: the footer, the share cards, the name shared links show
// and the structured data.
export const SHOP_NAME = "Legacy Tattoo Chicago";

export const ADDRESS = "2828 N. Milwaukee Ave.";
// The rest of the postal address and the map's coordinates, for search engines (the structured
// data); the pages show only the street.
export const CITY = "Chicago";
export const REGION = "IL";
export const POSTAL_CODE = "60618";
export const GEO = { latitude: 41.931581, longitude: -87.71116 };

// The phone as shown, and as a tap-to-call link.
export const PHONE = "773.697.9793";
export const PHONE_HREF = "tel:+17736979793";

// The shop's hours: days and time as the home page shows them, short as the site's share card
// shows them (null: left off the card), and openingHours in schema.org's format for search
// engines (null: no set hours).
export const HOURS = [
  {
    days: "Tuesday-Saturday:",
    time: "1 pm - 9 pm",
    short: "Tue–Sat 1–9",
    openingHours: "Tu-Sa 13:00-21:00",
  },
  {
    days: "Sunday:",
    time: "12 pm - 6 pm",
    short: "Sun 12–6",
    openingHours: "Su 12:00-18:00",
  },
  {
    days: "Monday:",
    time: "By appointment",
    short: null,
    openingHours: null,
  },
];

// The shop's profiles elsewhere: the home page's icons, and the structured data's sameAs, so
// search engines connect them to the site.
export const INSTAGRAM_URL = "https://www.instagram.com/legacytattoochicago/";
export const FACEBOOK_URL = "https://www.facebook.com/legacytattoochicago/";

// The contact form's id on the home page: the navbar's Contact link, the Contact Us button's
// scroll and the navbar's in-view line all find the form by it.
export const CONTACT_FORM_ID = "contactform";
