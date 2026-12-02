---
name: update-docs
description: Bring this monorepo's docs in line with a code change, following CLAUDE.md's rule that each topic is documented in exactly one file and everything else links to it. Use after any change that adds, moves, renames or removes files, exports, packages, workspaces, commands, env vars, calls between page and host, contract fields or catalog fields — and whenever the user says "update the docs", "fix the docs", "docs are stale" or asks to finish/commit a change. Also use before committing a refactor, even if the user didn't mention docs.
---

# Update docs

This repo documents each topic in exactly **one** file; every other file links to it. The doc index in the root [CLAUDE.md](../../../CLAUDE.md) (section "Doc index") says which file owns what. A change is not finished until the owning docs say what the code now does, and nothing else points at what no longer exists.

Why it matters: these docs are what the next person (or agent) reads instead of the code. A stale path or a second copy of a topic that drifted is worse than no doc, because it is trusted.

## 1. See what changed

```sh
git status --short                 # uncommitted work
git diff --stat <base>...HEAD      # a branch; <base> is usually main or v2
git diff -M --name-status <base>   # -M shows moves/renames as R
```

From the diff, write down the **names that changed**: file paths, folder names, package names (`@agoldenhub/...`), exported symbols, scripts, turbo tasks, env vars, call names, contract/catalog fields. Old names matter most: every place that still mentions one is a stale doc.

## 2. Find every doc that mentions them

Search all docs for each old name (and each moved path):

```sh
git grep -n -e '<old name>' -e '<old/path>' -- '*.md' ':!CHANGELOG.md'
```

Search code comments too (`-- ':!*.md'`): file-header comments here often name docs and other files, and they go stale the same way.

Then open the doc index in CLAUDE.md and pick the **owner** of each touched topic. For orientation, the usual owners:

| Change                                                         | Owning doc                                                              |
| -------------------------------------------------------------- | ----------------------------------------------------------------------- |
| a workspace's purpose, commands, folder layout, its file table | that workspace's `README.md`                                            |
| desktop layers, IPC, data on disk                              | `packages/desktop/docs/architecture.md`                                 |
| build, asar contents, CI release                               | `packages/desktop/docs/packaging.md`                                    |
| `status` answer fields, `updatable`                            | `apps/app-store/svelte-app/docs/contract.md`                            |
| `catalog.json`, `admin-can.json`                               | `apps/app-store/svelte-app/docs/catalog.md`                             |
| a page↔host call or `window.*` function                        | `apps/app-store/svelte-app/docs/host-bridge.md`                         |
| runes state, `localStorage` keys                               | `apps/app-store/svelte-app/docs/state.md`                               |
| a component's props/snippets, theme variables                  | `packages/svelte-components/docs/components.md`                         |
| workspace dependencies, turbo tasks, caching, hooks, env vars  | `docs/monorepo.md`                                                      |
| where new code goes, conventions, package names, root commands | `CLAUDE.md`                                                             |
| something a user of the app notices                            | `CHANGELOG.md` / `RELEASE-NOTES.md` (only then; these are user-facing) |

The index in CLAUDE.md wins over this table if they disagree.

## 3. Edit

- **Owner first.** Update the owning doc so it describes the code as it is now. Edit only the affected rows/sentences; leave the rest alone.
- **Everyone else links.** Any other doc that repeats the topic gets its copy replaced by a link to the owner. Never paste the same content into a second file, not even "a short summary".
- **Moved doc:** `git mv` it, then fix (a) the relative links *inside* it (its depth changed) and (b) every link *to* it (found in step 2). Update its line in the CLAUDE.md index.
- **New topic:** give it one home (the workspace README, or a new file in that workspace's `docs/`), add a line to the CLAUDE.md doc index, and add a row to "Where new code goes" if it tells people where to put something.
- **Renamed/removed package or workspace:** also check the package-name list and examples in CLAUDE.md, the workspace table in `docs/monorepo.md`, `turbo.json`, root `vitest.config.mjs`, and `package.json` descriptions.
- **Generated folders** (`build/`, `out/`, `page/`, `dist/`, `native/`) are never documentation sources; don't edit or link into them.

Write the way the existing docs do: plain words, short sentences, tables for lists of files/fields/commands, links instead of explanations of other topics. No file counts, no history ("was moved from…"), no TODOs: say what is, not what changed.

## 4. Verify

```sh
node .claude/skills/update-docs/scripts/check-links.mjs     # every relative link and #anchor in tracked .md files resolves
npx prettier --write <changed .md files>                     # tables get re-aligned
git grep -n -e '<each old name>' -- '*.md'                   # should now print nothing (CHANGELOG aside)
```

`check-links.mjs` exits non-zero and lists each broken link as `file:line → target`. Fix them all; a broken link usually means a missed move.

Finish by telling the user which docs you changed and why, in a line each, and anything you deliberately left (e.g. a CHANGELOG entry that needs their wording).
