// Server Action: sends a contact form message through the Headless CMS, which emails it to the
// shop with the visitor as Reply-To (docs/cms/contact.md). It runs on the server only, so the API
// key never reaches the browser. The form takes no photos (docs/site.md). Nothing is logged.
"use server";

import { CONTACT_EXTRAS } from "@/app/_data/contactOptions";

// Returns { isSent: true }, or { isSent: false } with the CMS's status and field errors when it
// answered with an error.
export async function sendContactMessage(formData) {
  // A bot filled the hidden honeypot field: answer as if sent, send nothing.
  if (formData.get("contactCode")) return { isSent: true };

  // Not wired up: the form can't send, so it shows its failure message.
  if (!process.env.HEADLESS_CMS_API_URL) return { isSent: false };

  try {
    const response = await fetch(
      `${process.env.HEADLESS_CMS_API_URL}/api/public/contact`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.HEADLESS_CMS_API_KEY}`,
          "X-CSRF-Protection": "1",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
          extras: CONTACT_EXTRAS.map(({ field, label }) => ({
            label,
            value: formData.get(field),
          })),
        }),
      },
    );
    if (response.ok) return { isSent: true };
    const { error } = await response.json();
    return { isSent: false, status: response.status, fields: error?.fields };
  } catch {
    // A network failure, or an error body that isn't JSON, is reported like any failed send.
    return { isSent: false };
  }
}
