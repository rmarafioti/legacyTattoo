// @vitest-environment jsdom
// Tests whether the home page's contact form counts as on screen: false until it scrolls into
// view, true while it is, false again when it leaves, and always false off the home page. jsdom
// has no IntersectionObserver, so a minimal one is filled in that lets each test say when the form
// enters or leaves.
import { act, renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { CONTACT_FORM_ID } from "@/app/_data/site";

import { useContactFormInView } from "./useContactFormInView";

// The callback of the last observer created, so a test can report the form entering or leaving.
let reportIntersection;

class FakeIntersectionObserver {
  constructor(callback) {
    reportIntersection = (isIntersecting) => callback([{ isIntersecting }]);
  }
  observe() {}
  disconnect() {}
}

beforeEach(() => {
  reportIntersection = undefined;
  vi.stubGlobal("IntersectionObserver", FakeIntersectionObserver);
  const form = document.createElement("div");
  form.id = CONTACT_FORM_ID;
  document.body.replaceChildren(form);
});

describe("useContactFormInView", () => {
  it("is false until the contact form comes into view", () => {
    const { result } = renderHook(() => useContactFormInView(true));

    expect(result.current).toBe(false);
  });

  it("is true while the form is in view and false again when it leaves", () => {
    const { result } = renderHook(() => useContactFormInView(true));

    act(() => reportIntersection(true));
    const whileInView = result.current;
    act(() => reportIntersection(false));

    expect(whileInView).toBe(true);
    expect(result.current).toBe(false);
  });

  it("is always false off the home page", () => {
    const { result } = renderHook(() => useContactFormInView(false));

    expect(reportIntersection).toBeUndefined();
    expect(result.current).toBe(false);
  });
});
