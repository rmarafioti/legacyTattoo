// Tests for sendContactMessage: the honeypot, what it sends to the CMS's contact route, and how it
// reports a refused or failed send.
import { describe, expect, it, vi } from "vitest";

import { mockFetch } from "@/test/helpers";
import { sendContactMessage } from "./sendContactMessage";

const MESSAGE = {
  name: "Test Visitor",
  email: "visitor@example.com",
  phone: "773 697 9793",
  artist: "No Preference",
  preferredDay: "This week",
  message: "A small rose on my forearm.",
  contactCode: "",
};

function formDataOf(values) {
  const formData = new FormData();
  for (const [name, value] of Object.entries(values)) {
    formData.append(name, value);
  }
  return formData;
}

function stubCmsEnv() {
  vi.stubEnv("HEADLESS_CMS_API_URL", "https://cms.test");
  vi.stubEnv("HEADLESS_CMS_API_KEY", "test-api-key");
}

describe("sendContactMessage", () => {
  it("reports a filled honeypot as sent without calling the CMS", async () => {
    stubCmsEnv();
    const fetchMock = mockFetch({ status: 201, body: {} });

    const result = await sendContactMessage(
      formDataOf({ ...MESSAGE, contactCode: "bot" }),
    );

    expect(result).toEqual({ isSent: true });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("fails without calling fetch when HEADLESS_CMS_API_URL is unset", async () => {
    const fetchMock = mockFetch({ status: 201, body: {} });

    const result = await sendContactMessage(formDataOf(MESSAGE));

    expect(result).toEqual({ isSent: false });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("posts the message to the contact route with the key and CSRF header", async () => {
    stubCmsEnv();
    const fetchMock = mockFetch({
      status: 201,
      body: { data: { received: true } },
    });

    const result = await sendContactMessage(formDataOf(MESSAGE));

    const [url, init] = fetchMock.mock.calls[0];
    expect(result).toEqual({ isSent: true });
    expect(url).toBe("https://cms.test/api/public/contact");
    expect(init.method).toBe("POST");
    expect(init.headers).toEqual({
      Authorization: "Bearer test-api-key",
      "X-CSRF-Protection": "1",
      "Content-Type": "application/json",
    });
    expect(JSON.parse(init.body)).toEqual({
      name: "Test Visitor",
      email: "visitor@example.com",
      message: "A small rose on my forearm.",
      extras: [
        { label: "Phone", value: "773 697 9793" },
        { label: "Artist", value: "No Preference" },
        { label: "Preferred day", value: "This week" },
      ],
    });
  });

  it("returns the CMS's field errors on a 400", async () => {
    stubCmsEnv();
    const fields = { email: "Please enter a valid email." };
    mockFetch({
      status: 400,
      body: {
        error: { message: "Please fix the highlighted fields.", fields },
      },
    });

    const result = await sendContactMessage(formDataOf(MESSAGE));

    expect(result).toEqual({ isSent: false, status: 400, fields });
  });

  it("reports a network failure as not sent", async () => {
    stubCmsEnv();
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("fetch")));

    const result = await sendContactMessage(formDataOf(MESSAGE));

    expect(result).toEqual({ isSent: false });
  });
});
