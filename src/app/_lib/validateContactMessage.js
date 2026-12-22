// Checks the contact form's fields in the browser before they are sent to the CMS, which checks
// them again (docs/cms/contact.md). Every field is required; the email must look like an address,
// the phone must be a US number of exactly 10 digits, and the name and message must fit the CMS's
// limits. The artist and day are fixed choices, so they always fit theirs.

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_DIGITS = 10;
// The CMS's limits, in characters.
const MAX_NAME_LENGTH = 100;
const MAX_MESSAGE_LENGTH = 5000;

function isMissing(value) {
  return typeof value !== "string" || value.trim() === "";
}

function isEmail(value) {
  return typeof value === "string" && EMAIL_PATTERN.test(value);
}

function isPhone(value) {
  return (
    typeof value === "string" &&
    value.replace(/\D/g, "").length === PHONE_DIGITS
  );
}

function checkName(name) {
  if (isMissing(name)) return "Please enter your name";
  if (name.length > MAX_NAME_LENGTH)
    return `Please keep your name to ${MAX_NAME_LENGTH} characters or fewer`;
  return null;
}

function checkMessage(message) {
  if (isMissing(message))
    return "Please provide us additional information about your tattoo request";
  if (message.length > MAX_MESSAGE_LENGTH)
    return `Please keep your message to ${MAX_MESSAGE_LENGTH} characters or fewer`;
  return null;
}

// Returns one entry per field: the message to show, or null when the field is fine.
export function validateContactMessage({
  name,
  email,
  phone,
  artist,
  preferredDay,
  message,
}) {
  return {
    name: checkName(name),
    email: isEmail(email) ? null : "Please enter a valid email address",
    phone: isPhone(phone) ? null : "Please enter a valid phone number",
    artist: isMissing(artist) ? "Please select your artist of choice" : null,
    preferredDay: isMissing(preferredDay)
      ? "Please select a preferred date"
      : null,
    message: checkMessage(message),
  };
}

export function hasErrors(errors) {
  return Object.values(errors).some(Boolean);
}
