import { expect, test } from "bun:test";
import { HOST_ACTION_DESTINATIONS } from "../../src/lib/host-actions";

test("Host verification directs users to the app, not a web document form", () => {
  expect(HOST_ACTION_DESTINATIONS.verify).toBe("/download-app");
});

test("Share a Ride directs users to the app, not a web publishing form", () => {
  expect(HOST_ACTION_DESTINATIONS.share).toBe("/download-app");
});
