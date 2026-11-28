---
title: Spik
description: A lightweight Neovim file finder — type to filter project files in a floating window and open one with Ctrl+N or Ctrl+P.
stack: [Lua, Neovim API, fd]
languages: [Lua]
role: "Plugin design and implementation — Lua, Neovim API"
category: developer-tools
featured: false
draft: false
status: completed
repo: https://github.com/chornchhayvanichea/spik.nvim
---

## What it does

A file picker for Neovim. `:Spik` (or `<leader>f`) opens a floating window filled
with the project's files. Typing filters the list as you go, Ctrl+N and Ctrl+P
move the selection, Enter opens the file, and Esc or Ctrl+C closes the picker.

## How it is built

- Lua plugin split across `init.lua`, `search.lua`, `ui.lua`, and `plugin/spik.lua`
- `fd --type f` collects the file list, skipping `plugin` and `plugins` directories
- Matching is a case-insensitive substring search over each path
- The picker is a full-width floating window holding a prompt line plus results,
  refreshed on `TextChangedI` / `TextChanged`
- Selection is drawn with a `CursorLine` highlight; files open via `:edit` with an
  escaped path
- Requires `fd`; completion is disabled inside the picker for `nvim-cmp`
  compatibility
