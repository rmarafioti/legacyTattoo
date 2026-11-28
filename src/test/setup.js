// Runs before every test file: stubs server-only, clears the CMS env vars so a test only sees the
// fake values it stubs itself and never the real ones from .env.local, and unmounts what each test
// rendered (Testing Library cleanup), so tests stay independent.
import { cleanup } from "@testing-library/react";
import { afterEach, beforeEach, vi } from "vitest";

// The real server-only module throws when imported outside a Next.js server build.
vi.mock("server-only", () => ({}));

beforeEach(() => {
  vi.stubEnv("HEADLESS_CMS_API_URL", undefined);
  vi.stubEnv("HEADLESS_CMS_API_KEY", undefined);
  vi.stubEnv("HEADLESS_CMS_WEBHOOK_SECRET", undefined);
});

afterEach(cleanup);
