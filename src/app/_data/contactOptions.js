// The contact form's fixed choices and questions: the artist choice listed before the shop's
// artists (whose names come from the CMS's staff profiles, through the home page), when the
// visitor would like to get tattooed, and the form's own questions as the CMS sends them.

export const NO_PREFERENCE = "No Preference";

export const PREFERRED_DAYS = [
  "Today",
  "This week",
  "This weekend",
  "At a later date",
];

// The form's own questions, sent to the CMS as extras (sendContactMessage.js): the shop's email
// lists each as its label and the visitor's answer, in this order. A CMS field error on
// extras.N.value belongs to the field at index N (ContactForm.jsx).
export const CONTACT_EXTRAS = [
  { field: "phone", label: "Phone" },
  { field: "artist", label: "Artist" },
  { field: "preferredDay", label: "Preferred day" },
];
