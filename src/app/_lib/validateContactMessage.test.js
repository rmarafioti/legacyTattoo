// Tests the contact form's field checks: each required field, the email and phone formats, the
// CMS's length limits, and a valid message.
import { describe, expect, it } from "vitest";

import { hasErrors, validateContactMessage } from "./validateContactMessage";

const VALID_MESSAGE = {
  name: "Test Visitor",
  email: "visitor@example.com",
  phone: "773 697 9793",
  artist: "No Preference",
  preferredDay: "This week",
  message: "A small rose on my forearm.",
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
      email: "visitor@example",
    });

    expect(errors.email).toBe("Please enter a valid email address");
  });

  it.each(["773 697 979", "1 773 697 9793"])(
    "refuses the phone number %s, which isn't 10 digits",
    (phone) => {
      const errors = validateContactMessage({ ...VALID_MESSAGE, phone });

      expect(errors.phone).toBe("Please enter a valid phone number");
    },
  );

  it("refuses a name over the CMS's 100 characters", () => {
    const errors = validateContactMessage({
      ...VALID_MESSAGE,
      name: "a".repeat(101),
    });

    expect(errors.name).toBe(
      "Please keep your name to 100 characters or fewer",
    );
  });

  it("refuses a message over the CMS's 5000 characters", () => {
    const errors = validateContactMessage({
      ...VALID_MESSAGE,
      message: "a".repeat(5001),
    });

    expect(errors.message).toBe(
      "Please keep your message to 5000 characters or fewer",
    );
  });
});
