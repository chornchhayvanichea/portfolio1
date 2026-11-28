---
title: Blog Platform
description: A blog platform with a Laravel JSON API and a React frontend — posts, comments, likes, bookmarks, reports, and an admin dashboard.
stack: [Laravel, PHP, MySQL, React, Vite, Tailwind CSS, Ant Design]
languages: [PHP, JavaScript, SQL]
role: "Full-stack build — Laravel JSON API and React single-page frontend"
category: full-stack
featured: true
draft: false
status: completed
repo: https://github.com/chornchhayvanichea/blog-react
---

## What it does

A blog platform made of a JSON API and a separate React single-page frontend.
Users sign up, write posts (drafts or published, with an image and a category),
comment, like, bookmark, and report content. Admins can ban users, review reports,
and restore deleted posts.

## How it is built

**blog-api** — Laravel 10 (PHP 8.1+)

- JWT authentication via `php-open-source-saver/jwt-auth` with the `api` guard
- MySQL, with images stored on the public disk
- FormRequests for validation, Policies for authorization, and API Resources for the JSON shape
- PHPUnit tests (currently the two skeleton examples)
- Sanctum and `doctrine/dbal` are installed but unused

**blog-react** — React 18 + Vite 7

- Ant Design 5 and Tailwind CSS 4
- React Router 7 with `createBrowserRouter`
- Axios with one instance and a Bearer token from `localStorage`
- React Context for auth, posts, and theme — no Redux
- Plain JavaScript, not TypeScript

## Repositories

- [blog-api](https://github.com/chornchhayvanichea/blog-api) — Laravel JSON API
- [blog-react](https://github.com/chornchhayvanichea/blog-react) — React single-page frontend
