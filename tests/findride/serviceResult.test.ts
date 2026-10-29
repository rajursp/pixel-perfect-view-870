import { expect, test } from "bun:test";
import { toServiceResult } from "../../src/v2/features/findride/data/serviceResult";

test("network failures return safe retry data without rejecting the server call", async () => {
  const result = await toServiceResult(async () => { throw new TypeError("fetch failed"); });
  expect(result).toEqual({ ok: false, error: "We couldn’t connect to the ride service. Please try again." });
});

test("valid service data passes through unchanged", async () => {
  expect(await toServiceResult(async () => ({ status: 401, json: null }))).toEqual({ ok: true, data: { status: 401, json: null } });
});