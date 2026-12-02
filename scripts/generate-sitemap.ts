/**
 * Writes the static sitemap files in public/ from the route files and the
 * route/city lists. Run `bun run sitemap` after adding or removing a page,
 * a popular route or a commute city.
 */
import { readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { commuteCities, popularRoutes } from "../src/lib/duri-data";
import { SITE_URL } from "../src/lib/seo";

/** Pages kept out of search: personal pages and placeholder ride listings. */
const EXCLUDED = new Set(["/my-rides"]);

const root = join(import.meta.dir, "..");

const staticPaths = readdirSync(join(root, "src/routes"))
  .filter((file) => file.endsWith(".tsx") && !file.startsWith("__") && !file.includes("$") && !file.includes("["))
  .map((file) => {
    const name = file.replace(/\.tsx$/, "").replace(/\.index$/, "").replace(/\./g, "/");
    return name === "index" ? "/" : `/${name}`;
  })
  .filter((path) => !EXCLUDED.has(path))
  .sort();

const routePaths = [
  ...popularRoutes.map((route) => `/rideshare/${route.slug}`),
  ...commuteCities.map((city) => `/daily-commute/${city.slug}`),
];

const loc = (path: string) => (path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`);
const header = '<?xml version="1.0" encoding="UTF-8"?>\n';

const urlset = (paths: string[]) =>
  `${header}<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths
    .map((path) => `  <url><loc>${loc(path)}</loc></url>`)
    .join("\n")}\n</urlset>\n`;

const files = { "sitemap-pages.xml": staticPaths, "sitemap-routes.xml": routePaths };
for (const [name, paths] of Object.entries(files)) {
  writeFileSync(join(root, "public", name), urlset(paths));
}

writeFileSync(
  join(root, "public/sitemap.xml"),
  `${header}<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(files)
    .map((name) => `  <sitemap><loc>${SITE_URL}/${name}</loc></sitemap>`)
    .join("\n")}\n</sitemapindex>\n`,
);

console.log(`Wrote ${staticPaths.length} pages and ${routePaths.length} route pages.`);
