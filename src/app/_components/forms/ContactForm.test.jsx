// @vitest-environment jsdom
// Tests the contact form in a browser-like DOM, with the sendContactMessage Server Action mocked
// as the only edge (it is the network): an empty form shows its errors without sending, the
// artist choices are No Preference then the artists it is given, the phone formats as typed, a
// CMS field error shows as that field's error, a failed send shows the failure message, and a
// successful send opens the success modal.
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { sendContactMessage } from "@/app/_lib/sendContactMessage";
import ContactForm from "./ContactForm";

vi.mock("@/app/_lib/sendContactMessage", () => ({
  sendContactMessage: vi.fn(),
}));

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
    expect(sendContactMessage).not.toHaveBeenCalled();
  });

  it("offers No Preference, then each artist it is given", () => {
    render(<ContactForm artists={ARTISTS} />);

    const options = [...screen.getByLabelText("Choose An Artist:").options];

    expect(options.map((option) => option.textContent)).toEqual([
      "Artist of choice",
      "No Preference",
      "Amanda",
      "Nadia",
    ]);
  });

  it("formats the phone number as the visitor types it", () => {
    render(<ContactForm artists={ARTISTS} />);

    fireEvent.change(screen.getByLabelText("Phone:"), {
      target: { value: "7736979793" },
    });

    expect(screen.getByLabelText("Phone:").value).toBe("773 697 9793");
  });

  it("shows a field error the CMS sends back as that field's error", async () => {
    sendContactMessage.mockResolvedValue({
      isSent: false,
      status: 400,
      fields: { "extras.0.value": "Please enter a valid phone number." },
    });
    render(<ContactForm artists={ARTISTS} />);

    fillForm();
    send();

    expect(
      await screen.findByText("*Please enter a valid phone number.*"),
    ).toBeTruthy();
    expect(
      screen.queryByText("**Message failed to send. Please try again**"),
    ).toBeNull();
  });

  it("shows the failure message when the send fails", async () => {
    sendContactMessage.mockResolvedValue({ isSent: false, status: 500 });
    render(<ContactForm artists={ARTISTS} />);

    fillForm();
    send();

    expect(
      await screen.findByText("**Message failed to send. Please try again**"),
    ).toBeTruthy();
    expect(screen.queryByText("Message Sent!")).toBeNull();
  });

  it("sends the form's fields and opens the success modal", async () => {
    sendContactMessage.mockResolvedValue({ isSent: true });
    render(<ContactForm artists={ARTISTS} />);

    fillForm();
    send();

    expect(await screen.findByText("Message Sent!")).toBeTruthy();
    const formData = sendContactMessage.mock.calls[0][0];
    expect(Object.fromEntries(formData)).toEqual({
      name: "Test Visitor",
      email: "visitor@example.com",
      phone: "773 697 9793",
      artist: "No Preference",
      preferredDay: "This week",
      message: "A small rose on my forearm.",
      contactCode: "",
    });
  });
});
