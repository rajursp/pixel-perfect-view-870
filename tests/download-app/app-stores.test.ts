import { describe, expect, test } from "bun:test";
import { getAppStoreRedirect } from "../../src/lib/app-stores";

describe("Download App device redirects", () => {
  test("iPhone opens the Duri App Store listing", () => {
    expect(
      getAppStoreRedirect(
        "/download-app",
        "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)",
      ),
    ).toBe("https://apps.apple.com/in/app/duri/id6755706995");
  });
  test("Android opens the Duri Play Store listing", () => {
    expect(getAppStoreRedirect("/download-app/", "Mozilla/5.0 (Linux; Android 15; Pixel 9)")).toBe(
      "https://play.google.com/store/apps/details?id=com.hst.duriapp",
    );
  });
  test("desktop and other devices stay on Download App", () => {
    for (const userAgent of [
      "Windows NT 10.0",
      "Macintosh; Intel Mac OS X",
      "iPad; CPU OS 18_0",
      "",
    ])
      expect(getAppStoreRedirect("/download-app", userAgent)).toBeNull();
  });
  test("all other pages remain unchanged on either phone platform", () => {
    for (const path of [
      "/",
      "/find-a-ride",
      "/host",
      "/rides",
      "/daily-commute",
      "/download-app-faqs",
    ])
      for (const userAgent of ["iPhone", "Android"])
        expect(getAppStoreRedirect(path, userAgent)).toBeNull();
  });
});
