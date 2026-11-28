# Portfolio

Personal portfolio for Chhayvanichea Chorn — a statically generated Nuxt 4 site
with project case studies managed in Markdown through Nuxt Content.

## Stack

- Nuxt 4 + Vue 3 + TypeScript
- Nuxt Content (Markdown project pages)
- Plain CSS in `app/assets/css/main.css`
- Vitest for the SEO, sitemap, and theme helpers

## Requirements

- Node.js ≥ 22.5 (`@nuxt/content` uses the native SQLite connector)
- pnpm 11

## Commands

```bash
pnpm install      # install dependencies (runs nuxt prepare)
pnpm dev          # dev server at http://localhost:3000
pnpm test         # Vitest suite
pnpm generate     # static build into .output/public
pnpm preview      # preview the generated build
```

There is no lint or typecheck script. `pnpm test` and `pnpm generate` are the
verification path; inspect the generated HTML in `.output/public/` after changes.

## Routes

| Route | Source |
| --- | --- |
| `/` | `app/pages/index.vue` — up to three featured projects |
| `/projects` | `app/pages/projects/index.vue` — all published projects by category |
| `/projects/full-stack` | `app/pages/projects/full-stack.vue` |
| `/projects/developer-tools` | `app/pages/projects/developer-tools.vue` |
| `/projects/[slug]` | `app/pages/projects/[slug].vue` — project case study |
| `/about`, `/contact` | `app/pages/about.vue`, `app/pages/contact.vue` |

Category pages are created only for categories that contain published projects.

## Adding a project

Create `content/projects/<slug>.md`:

```yaml
---
title: Project name
description: One sentence used on cards and as the meta description.
stack: [Laravel, React, PostgreSQL]
languages: [PHP, JavaScript, SQL]
role: "Full-stack build — API and frontend"
category: full-stack # full-stack | developer-tools | systems | experiments | data
featured: false # true shows it on the homepage (max 3)
draft: false # true hides it from all public pages and the sitemap
status: completed # completed | in-progress | experimental
repo: https://github.com/...
demo: https://... # optional
---

## What it does

## How it is built
```

`title` and `description` are required and must be non-empty. Optional fields
default to `stack: []`, `languages: []`, `featured: false`, `draft: false`,
`status: completed`, and `screenshots: []`.

If the project uses a category that does not have a page yet, add
`app/pages/projects/<category>.vue` containing
`<ProjectCategoryPage slug="<category>" />`. Empty categories are not published.

## SEO

All canonical, Open Graph, and sitemap URLs derive from `site.url` in
`shared/site.config.ts`. Change that one value when the production host changes.
`sitemap.xml` and `robots.txt` are generated in `server/routes/` from
`shared/routes.ts` plus the published projects and their non-empty categories.
Draft projects are excluded from the sitemap.

## Deployment

`pnpm generate` writes a fully static site to `.output/public`. Serve that
directory as-is, including the `__nuxt_content/` tree — project pages need it to
hydrate their Markdown content. No server runtime is required.
