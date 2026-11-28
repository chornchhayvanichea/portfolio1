---
title: Church CMS
description: A content management system for a church website — a public sermon library with audio/video playback, blog posts, event listings, search, and a contact form, plus a role-gated admin dashboard.
stack: [Laravel, PHP, Nuxt 4, Vue 3, TypeScript, Tailwind CSS]
role: "Full-stack build — Laravel REST API, Nuxt frontend, admin dashboard"
featured: 3
repo: https://github.com/chornchhayvanichea/church-cms
demo: https://church-cms-nu.vercel.app/
---

## What it does

A content management system for a church website. The public site serves a sermon
library with audio/video playback, blog posts, event listings, search, and a contact
form. A role-gated admin dashboard lets staff manage all content, media, users, and
site settings without touching code.

## How it is built

- Laravel REST API with Sanctum authentication
- Nuxt 4 + Vue 3 frontend in TypeScript
- SQLite for local data, with media handled through Spatie MediaLibrary
- Role-gated dashboard for content, media, users, and settings
- API deployed on Render, frontend on Vercel
