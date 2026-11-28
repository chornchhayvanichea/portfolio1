import { describe, expect, it } from "vitest";
import { staticRoutes } from "#shared/routes";
import { buildUrl } from "#shared/utils/seo";
import {
  buildRobotsTxt,
  buildSitemapLocs,
  buildSitemapXml,
} from "#shared/utils/sitemap";

describe("buildSitemapLocs", () => {
  it("assembles static and content routes into absolute sitemap URLs", () => {
    const contentPaths = [
      "/projects/full-stack",
      "/projects/blog-platform",
      "/projects/cms",
    ];
    const locs = buildSitemapLocs(staticRoutes, contentPaths);

    expect(locs).toEqual(
      [...staticRoutes, ...contentPaths].map((path) => buildUrl(path)),
    );

    const xml = buildSitemapXml(locs);
    expect(xml.match(/<loc>/g)).toHaveLength(
      staticRoutes.length + contentPaths.length,
    );
    for (const loc of locs) {
      expect(xml).toContain(`<loc>${loc}</loc>`);
    }
  });
});

describe("buildSitemapXml", () => {
  it("emits one loc per URL inside a valid urlset", () => {
    const xml = buildSitemapXml([buildUrl("/"), buildUrl("/projects/x")]);
    expect(xml).toContain("<?xml");
    expect(xml).toContain(
      'xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"',
    );
    expect(xml).toContain(`<loc>${buildUrl("/")}</loc>`);
    expect(xml).toContain(`<loc>${buildUrl("/projects/x")}</loc>`);
    expect(xml).toContain("</urlset>");
  });

  it("escapes XML special characters in locations", () => {
    const xml = buildSitemapXml(["https://example.test/a?b=1&c=2"]);
    expect(xml).toContain("<loc>https://example.test/a?b=1&amp;c=2</loc>");
  });
});

describe("buildRobotsTxt", () => {
  it("references the sitemap cleanly", () => {
    expect(buildRobotsTxt(buildUrl("/sitemap.xml"))).toBe(
      `User-agent: *\nAllow: /\n\nSitemap: ${buildUrl("/sitemap.xml")}\n`,
    );
  });
});
