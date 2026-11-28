import { staticRoutes } from "../../shared/routes";
import { projectCategories } from "../../shared/projects";
import {
  buildSitemapLocs,
  buildSitemapXml,
} from "../../shared/utils/sitemap";

export default eventHandler(async (event) => {
  const projects = await queryCollection(event, "projects")
    .where("draft", "=", false)
    .select("path", "category")
    .all();

  const publishedCategories = new Set(
    projects.map((project) => project.category),
  );
  const categoryPaths = projectCategories
    .filter((category) => publishedCategories.has(category.slug))
    .map((category) => `/projects/${category.slug}`);

  const locs = buildSitemapLocs(staticRoutes, [
    ...categoryPaths,
    ...projects.map((project) => project.path),
  ]);

  setHeader(event, "content-type", "application/xml");
  return buildSitemapXml(locs);
});
