---
title: Personal Finance Tracker
description: A full-stack finance app for tracking income and expenses by category, with monthly and all-time summaries.
stack: [Go, SQLite, Vue 3, TypeScript]
languages: [Go, TypeScript, SQL]
role: "Full-stack build — Go REST API and Vue single-page frontend"
category: full-stack
featured: false
draft: false
status: completed
repo: https://github.com/chornchhayvanichea/personal-finance-tracker
---

## What it does

A personal finance application split into a Go REST API and a Vue single-page
frontend. Users register and sign in, create categories such as Food or Salary,
and record transactions against them. A dashboard shows balance, income and
expense totals for a selected month or all time, and transactions can be filtered
by type and category and are grouped by day.

Everything is scoped per user: every category and transaction carries a
`user_id`, and every backend query filters on it.

## How it is built

- Layered Go API: handlers delegate to services, which own the database work
- Bearer-token authentication with hashed passwords; protected routes sit behind
  a middleware group that puts the user ID into the request context
- Models are auto-migrated into SQLite on startup and soft-deleted
- A Vue single-page frontend guards its authenticated routes and redirects to
  login, keeping the token in local storage
- Client-side stores cache the lists, compute dashboard totals in the browser,
  and reset on logout with a generation guard so stale responses cannot leak
  between sessions
- Mobile-first layout with a bottom nav on small screens; amounts are formatted
  per currency
- Dev setup proxies `/api` from the Vite server to the Go API
