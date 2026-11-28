import { buildUrl } from "./seo";

export function buildSitemapLocs(
  staticPaths: string[],
  contentPaths: string[],
): string[] {
  return [...staticPaths, ...contentPaths].map(buildUrl);
}

const xmlEscapes: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&apos;",
};

function escapeXml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => xmlEscapes[char] ?? char);
}

export function buildSitemapXml(locs: string[]): string {
  const urls = locs
    .map((loc) => `  <url><loc>${escapeXml(loc)}</loc></url>`)
    .join("\n");

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    urls,
    "</urlset>",
    "",
  ].join("\n");
}

export function buildRobotsTxt(sitemapUrl: string): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl}\n`;
}
