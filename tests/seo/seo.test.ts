import { describe, expect, test } from "bun:test";
import { SITE_URL, absoluteUrl, breadcrumbSchema, withSeo } from "../../src/lib/seo";

const base = {
  meta: [
    { title: "About Duri" },
    { name: "description", content: "Who we are." },
    { property: "og:title", content: "About" },
  ],
  links: [{ rel: "canonical", href: "/about" }],
};

describe("withSeo", () => {
  test("canonical and og:url are the page's own absolute address", () => {
    const head = withSeo("/about", base);
    expect(head.links.filter((l) => l.rel === "canonical")).toEqual([
      { rel: "canonical", href: `${SITE_URL}/about` },
    ]);
    expect(head.meta).toContainEqual({ property: "og:url", content: `${SITE_URL}/about` });
  });

  test("share images become absolute URLs", () => {
    const head = withSeo("/", base, { image: "/__l5e/a.webp" });
    expect(head.meta).toContainEqual({ property: "og:image", content: `${SITE_URL}/__l5e/a.webp` });
    expect(head.meta).toContainEqual({ name: "twitter:image", content: `${SITE_URL}/__l5e/a.webp` });
  });

  test("hidden pages are noindex and carry no canonical", () => {
    const head = withSeo("/my-rides", base, { noindex: true });
    expect(head.meta).toContainEqual({ name: "robots", content: "noindex, follow" });
    expect(head.links.some((l) => l.rel === "canonical")).toBe(false);
  });

  test("the home address keeps its trailing slash", () => {
    expect(absoluteUrl("/")).toBe(`${SITE_URL}/`);
  });
});

test("breadcrumb trail starts at Home and ends on the current page", () => {
  const trail = breadcrumbSchema([{ label: "Legal", to: "/legal" }, { label: "Terms" }], "/legal/terms");
  expect(trail.itemListElement.map((i) => i.item)).toEqual([
    `${SITE_URL}/`,
    `${SITE_URL}/legal`,
    `${SITE_URL}/legal/terms`,
  ]);
});
