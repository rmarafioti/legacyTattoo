// Tests the contact form's field checks: each required field, the email and phone formats, and a
// valid message.
import { describe, expect, it } from "vitest";

import { hasErrors, validateContactMessage } from "./validateContactMessage";

const VALID_MESSAGE = {
  user_name: "Test Visitor",
  user_email: "visitor@example.com",
  user_phone: "773 697 9793",
  artist_choice: "No Preference",
  date_choice: "This week",
  user_message: "A small rose on my forearm.",
};

describe("validateContactMessage", () => {
  it("finds no errors in a valid message", () => {
    const errors = validateContactMessage(VALID_MESSAGE);

    expect(hasErrors(errors)).toBe(false);
  });

  it.each(Object.keys(VALID_MESSAGE))(
    "refuses a message with %s left blank",
    (field) => {
      const errors = validateContactMessage({
        ...VALID_MESSAGE,
        [field]: "  ",
      });

      expect(errors[field]).toBeTruthy();
      expect(hasErrors(errors)).toBe(true);
    },
  );

  it("refuses an email without a domain", () => {
    const errors = validateContactMessage({
      ...VALID_MESSAGE,
      user_email: "visitor@example",
    });

    expect(errors.user_email).toBe("Please enter a valid email address");
  });

  it.each(["773 697 979", "1 773 697 9793"])(
    "refuses the phone number %s, which isn't 10 digits",
    (user_phone) => {
      const errors = validateContactMessage({ ...VALID_MESSAGE, user_phone });

      expect(errors.user_phone).toBe("Please enter a valid phone number");
    },
  );
});
