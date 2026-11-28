// Checks the contact form's fields before EmailJS sends them. Every field is required; the email
// must look like an address and the phone must be a US number of exactly 10 digits.

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_DIGITS = 10;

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

// Returns one entry per field: the message to show, or null when the field is fine.
export function validateContactMessage({
  user_name,
  user_email,
  user_phone,
  artist_choice,
  date_choice,
  user_message,
}) {
  return {
    user_name: isMissing(user_name) ? "Please enter your name" : null,
    user_email: isEmail(user_email)
      ? null
      : "Please enter a valid email address",
    user_phone: isPhone(user_phone)
      ? null
      : "Please enter a valid phone number",
    artist_choice: isMissing(artist_choice)
      ? "Please select your artist of choice"
      : null,
    date_choice: isMissing(date_choice)
      ? "Please select a preferred date"
      : null,
    user_message: isMissing(user_message)
      ? "Please provide us additional information about your tattoo request"
      : null,
  };
}

export function hasErrors(errors) {
  return Object.values(errors).some(Boolean);
}
