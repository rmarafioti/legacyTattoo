// Runs before every test file: unmounts what each test rendered, so tests stay independent.
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

afterEach(cleanup);
