import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { projectCategories } from "#shared/projects";

const contentDir = new URL("../content/projects/", import.meta.url);
const pagesDir = new URL("../app/pages/projects/", import.meta.url);

function categoriesInUse(): string[] {
  const used = new Set<string>();
  for (const file of readdirSync(contentDir)) {
    const frontmatter = readFileSync(new URL(file, contentDir), "utf8").split(
      "---",
    )[1];
    const match = frontmatter?.match(/^category:\s*(\S+)\s*$/m);
    if (match) used.add(match[1]!);
  }
  return [...used].sort();
}

describe("project categories", () => {
  // An empty category page 404s during prerender, so a project using a category
  // without a page breaks `pnpm generate`.
  it("has a page for every category used by a project", () => {
    const pages = new Set(
      readdirSync(pagesDir).map((file) => file.replace(/\.vue$/, "")),
    );
    const missing = categoriesInUse().filter((slug) => !pages.has(slug));
    expect(missing).toEqual([]);
  });

  it("only uses known category slugs", () => {
    const known = new Set<string>(projectCategories.map(({ slug }) => slug));
    expect(categoriesInUse().filter((slug) => !known.has(slug))).toEqual([]);
  });
});
