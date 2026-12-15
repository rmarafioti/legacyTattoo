// @vitest-environment jsdom
// Tests the contact form in a browser-like DOM, with EmailJS mocked as the only edge: an empty
// form shows its errors without sending, the artist choices are No Preference, the artists it
// is given, then the unpublished ones (each once), the phone formats as typed, a failed send shows the failure message, and a
// successful send opens the success modal.
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import emailjs from "@emailjs/browser";

import ContactForm from "./ContactForm";

vi.mock("@emailjs/browser", () => ({ default: { sendForm: vi.fn() } }));

const ARTISTS = ["Amanda", "Nadia"];

function fillForm() {
  fireEvent.change(screen.getByLabelText("Name:"), {
    target: { value: "Test Visitor" },
  });
  fireEvent.change(screen.getByLabelText("Email:"), {
    target: { value: "visitor@example.com" },
  });
  fireEvent.change(screen.getByLabelText("Phone:"), {
    target: { value: "7736979793" },
  });
  fireEvent.change(screen.getByLabelText("Choose An Artist:"), {
    target: { value: "No Preference" },
  });
  fireEvent.change(screen.getByLabelText("I Would Like to Get Tattooed:"), {
    target: { value: "This week" },
  });
  fireEvent.change(screen.getByLabelText("Additional information:"), {
    target: { value: "A small rose on my forearm." },
  });
}

function send() {
  fireEvent.click(screen.getByRole("button", { name: "Send" }));
}

describe("ContactForm", () => {
  it("shows every field's error and sends nothing when the form is empty", () => {
    render(<ContactForm artists={ARTISTS} />);

    send();

    expect(screen.getByText("*Please enter your name*")).toBeTruthy();
    expect(
      screen.getByText("*Please enter a valid phone number*"),
    ).toBeTruthy();
    expect(
      screen.getByText(
        "*Please provide us additional information about your tattoo request*",
      ),
    ).toBeTruthy();
    expect(emailjs.sendForm).not.toHaveBeenCalled();
  });

  it("offers No Preference, each artist it is given, then the unpublished artists", () => {
    render(<ContactForm artists={ARTISTS} />);

    const options = [...screen.getByLabelText("Choose An Artist:").options];

    expect(options.map((option) => option.textContent)).toEqual([
      "Artist of choice",
      "No Preference",
      "Amanda",
      "Nadia",
      "Brian",
      "Xan",
    ]);
  });

  it("lists an unpublished artist once when the CMS lists them too", () => {
    render(<ContactForm artists={["Amanda", "Brian"]} />);

    const options = [...screen.getByLabelText("Choose An Artist:").options];

    expect(
      options.filter((option) => option.textContent === "Brian"),
    ).toHaveLength(1);
  });

  it("formats the phone number as the visitor types it", () => {
    render(<ContactForm artists={ARTISTS} />);

    fireEvent.change(screen.getByLabelText("Phone:"), {
      target: { value: "7736979793" },
    });

    expect(screen.getByLabelText("Phone:").value).toBe("773 697 9793");
  });

  it("shows the failure message when EmailJS fails", async () => {
    emailjs.sendForm.mockRejectedValue({ status: 500, text: "error" });
    render(<ContactForm artists={ARTISTS} />);

    fillForm();
    send();

    expect(
      await screen.findByText("**Message failed to send. Please try again**"),
    ).toBeTruthy();
    expect(screen.queryByText("Message Sent!")).toBeNull();
  });

  it("sends the form with the EmailJS ids and opens the success modal", async () => {
    emailjs.sendForm.mockResolvedValue({ status: 200, text: "OK" });
    render(<ContactForm artists={ARTISTS} />);

    fillForm();
    send();

    expect(await screen.findByText("Message Sent!")).toBeTruthy();
    expect(emailjs.sendForm).toHaveBeenCalledWith(
      "Patdoh-fibtuj-dykpo4",
      "template_n87aapr",
      expect.any(HTMLFormElement),
      "P56-RKtiP9eSdHIHL",
    );
  });
});
