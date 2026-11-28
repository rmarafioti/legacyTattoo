// Formats the contact form's phone field as the visitor types: digits only, at most 10, grouped
// as "773 697 9793". The same value the cleave.js US phone formatter used to produce, since it is
// what the shop receives by email.
const MAX_DIGITS = 10;

export function formatPhone(value) {
  const digits = value.replace(/\D/g, "").slice(0, MAX_DIGITS);
  return [digits.slice(0, 3), digits.slice(3, 6), digits.slice(6)]
    .filter(Boolean)
    .join(" ");
}
