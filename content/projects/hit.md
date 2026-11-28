---
title: hit
description: A Go CLI that runs a full CRUD test cycle against your API from one JSON config file.
stack: [Go, Cobra, REST APIs, JSON]
languages: [Go]
role: "CLI design and implementation — Go with Cobra"
category: developer-tools
featured: true
draft: false
status: completed
repo: https://github.com/chornchhayvanichea/hit
---

## What it does

A command-line tool for testing REST APIs without clicking through Postman. You
describe your resources once in a `hit.json` file, and `hit run user` fires a full
create → list → show → update → delete cycle, automatically passing the ID from the
created record into later requests.

It generates standard CRUD endpoints with `hit gen`, applies shared headers and a
base URL, and prints method, path, status and latency for each request, with
optional pretty-printed responses.

## How it is built

- Go CLI built with Cobra
- One `hit.json` file describes resources, the base URL, and shared headers
- `hit gen` scaffolds standard CRUD endpoints
- `hit run <resource>` chains the created ID into later requests
- Per-request output shows method, path, status, and latency; responses can be pretty-printed
