---
title: Church CMS
description: A full-stack content management system for a church website, featuring a public sermon library with audio/video playback, blog posts, event listings, search, and a contact form, alongside an admin dashboard for managing website content.
stack:
  [
    Laravel 12,
    PHP 8.4,
    Nuxt 4,
    Vue 3,
    TypeScript,
    Tailwind CSS 4,
    PostgreSQL,
    Cloudflare R2,
  ]
languages: [PHP, TypeScript, SQL]
role: "Full-stack build — Laravel REST API, Nuxt frontend, admin dashboard"
category: full-stack
featured: true
draft: false
status: completed
repo: https://github.com/chornchhayvanichea/church-cms
demo: https://church-cms-nu.vercel.app/
---

## What it does

A content management system for a church website. The public site provides a sermon library with audio/video playback, blog posts, event listings, search, and a contact form. An administrative dashboard allows staff to manage content, media, users, and website settings without modifying code.

## How it is built

- Laravel 12 REST API with Sanctum authentication
- Nuxt 4 + Vue 3 frontend built with TypeScript
- PostgreSQL database hosted on Neon
- Cloudflare R2 for media storage
- Domain-based frontend architecture using services and Pinia stores
- Backend deployed on Render using Docker; frontend deployed on Vercel
