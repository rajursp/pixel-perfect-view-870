/**
 * Search and sharing tags shared by every page.
 * Routes pass their own title/description tags to `withSeo`, which adds the
 * parts that must stay identical site-wide: canonical URL, og:url, Twitter
 * twins, share image and indexing rules.
 */

/** Public address of the site. Change here when a custom domain is connected. */
export const SITE_URL = "https://pixel-perfect-view-870.lovable.app";
export const SITE_NAME = "Duri";

type MetaTag = {
  title?: string;
  name?: string;
  property?: string;
  content?: string;
  charSet?: string;
};
type LinkTag = { rel: string; href: string; type?: string };
type ScriptTag = { type: string; children: string };

export type HeadParts = {
  meta?: MetaTag[];
  links?: LinkTag[];
  scripts?: ScriptTag[];
};

export type SeoOptions = {
  /** Site-relative or absolute URL of the photo the page shows. */
  image?: string;
  imageAlt?: string;
  /** Keep the page out of search results (personal or placeholder pages). */
  noindex?: boolean;
  /** Extra schema.org objects for this page. */
  schema?: Record<string, unknown>[];
};

export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  const clean = path.startsWith("/") ? path : `/${path}`;
  return clean === "/" ? `${SITE_URL}/` : `${SITE_URL}${clean.replace(/\/$/, "")}`;
}

function find(meta: MetaTag[], key: "name" | "property", value: string): string | undefined {
  return meta.find((tag) => tag[key] === value)?.content;
}

export function withSeo(path: string, head: HeadParts, options: SeoOptions = {}) {
  const url = absoluteUrl(path);
  const managed = new Set([
    "og:url",
    "og:image",
    "og:image:alt",
    "og:locale",
    "twitter:image",
    "twitter:title",
    "twitter:description",
    "robots",
  ]);
  const meta = (head.meta ?? []).filter(
    (tag) => !managed.has(tag.property ?? "") && !managed.has(tag.name ?? ""),
  );

  const title = find(meta, "property", "og:title") ?? meta.find((tag) => tag.title)?.title;
  const description = find(meta, "property", "og:description") ?? find(meta, "name", "description");

  meta.push({ property: "og:url", content: url }, { property: "og:locale", content: "en_IN" });
  if (title) meta.push({ name: "twitter:title", content: title });
  if (description) meta.push({ name: "twitter:description", content: description });
  if (options.image) {
    const image = absoluteUrl(options.image);
    meta.push({ property: "og:image", content: image }, { name: "twitter:image", content: image });
    if (options.imageAlt) meta.push({ property: "og:image:alt", content: options.imageAlt });
  }
  meta.push({
    name: "robots",
    content: options.noindex ? "noindex, follow" : "index, follow, max-image-preview:large",
  });

  const links = (head.links ?? []).filter((link) => link.rel !== "canonical");
  if (!options.noindex) links.push({ rel: "canonical", href: url });

  const scripts = [
    ...(head.scripts ?? []),
    ...(options.schema ?? []).map((data) => ({
      type: "application/ld+json",
      children: JSON.stringify(data),
    })),
  ];

  return { meta, links, scripts };
}

/** schema.org trail from Home to the current page. */
export function breadcrumbSchema(items: { label: string; to?: string }[], currentPath: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ label: "Home", to: "/" }, ...items].map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: absoluteUrl(item.to ?? currentPath),
    })),
  };
}
