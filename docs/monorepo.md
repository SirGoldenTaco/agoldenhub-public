# Monorepo build pipeline

npm workspaces (`apps/*`, `packages/*`) with [Turborepo](https://turborepo.com) running the tasks. The root scripts and day-to-day commands are in [CLAUDE.md](../CLAUDE.md#using-the-monorepo); this file explains what turbo does with them ([turbo.json](../turbo.json)).

## Workspaces and their dependencies

| Workspace                       | Path                                                                  | Depends on (workspaces)                   | Produces                                                  |
| ------------------------------- | --------------------------------------------------------------------- | ----------------------------------------- | --------------------------------------------------------- |
| `@agoldenhub/tsconfig`          | [packages/tsconfig](../packages/tsconfig/README.md)                   | none                                      | nothing (JSON presets)                                    |
| `@agoldenhub/eslint-config`     | [packages/eslint-config](../packages/eslint-config/README.md)         | none                                      | nothing (JS config)                                       |
| `@agoldenhub/shared`            | [packages/shared](../packages/shared/README.md)                       | tsconfig, eslint-config                   | `dist/` (`build`)                                         |
| `@agoldenhub/svelte-components` | [packages/svelte-components](../packages/svelte-components/README.md) | tsconfig, eslint-config                   | nothing: consumed as source                               |
| `@agoldenhub/ui`                | [apps/ui](../apps/ui/README.md)                                       | shared, svelte-components                 | `build/` (`build`)                                        |
| `agoldenhub`                    | [apps/desktop](../apps/desktop/README.md)                             | shared; ui (devDependency, for its build) | `out/`, `page/` (`build`); `dist/` (`dist`, `dist:linux`) |
| `@agoldenhub/android`           | [apps/android](../apps/android/README.md)                             | ui (devDependency, for its build)         | the APK (`apk`)                                           |

A `devDependency` on a workspace exists only to order the builds: `^build` means "the `build` task of every workspace I depend on", so the desktop and Android apps get the ui built first.

## Tasks

| Task                        | `dependsOn` | Cached | Notes                                                                                                                     |
| --------------------------- | ----------- | :----: | ------------------------------------------------------------------------------------------------------------------------- |
| `build`                     | `^build`    |  yes   | outputs `build/**`, `out/**`, `page/**`, `dist/**` are restored on a cache hit                                            |
| `dev`                       | `^build`    |   no   | persistent (the Vite dev server); the root `npm run dev` filters it to `@agoldenhub/ui`                                   |
| `dist`, `dist:linux`        | `build`     |   no   | the same workspace's `build` first; `dist` passes `CSC_*` (electron-builder code signing) through                         |
| `apk`                       | `^build`    |   no   | `GITHUB_RUN_NUMBER` and `UPDATE_TOKEN` are hashed inputs; `JAVA_HOME`, `ANDROID_*`, `GRADLE_*`, `KS_*` are passed through |
| `test`, `typecheck`, `lint` | `^build`    |  yes   | no outputs (only logs are cached); `^build` so imports of `@agoldenhub/shared` resolve to a built `dist/`                 |

A workspace without a script for a task is skipped for it (for example `svelte-components` has no `build`, `android` only has `apk`).

`npm run dist` therefore runs: `shared#build` → `ui#build` → `agoldenhub#build` (tsc + copy-page) → `agoldenhub#dist`. What happens inside the desktop steps: [packaging.md](../apps/desktop/docs/packaging.md).

## Environment variables

Turbo 2 runs tasks in strict environment mode: a task sees only the variables listed for it in `turbo.json` (`env` changes the cache hash, `passThroughEnv` doesn't) plus a few system ones. A task that needs a new variable must have it added there, or it silently gets nothing.

## Caching

The cache is local (`.turbo/` in each workspace and the root, git-ignored). A task re-runs when its workspace's files, its dependencies' outputs, or its hashed `env` change. If a build output looks stale, `npx turbo run build --force` ignores the cache.

The root `npm run typecheck` also runs `tsc -p tsconfig.json` at the root, outside turbo, for the root `*.mjs` files and `apps/ui/vite.config.mjs`.

## Adding a workspace

1. A folder under `apps/` (something that runs or ships) or `packages/` (something other workspaces import), with a `package.json` whose scripts use the task names above.
2. `devDependencies` on `@agoldenhub/tsconfig` and `@agoldenhub/eslint-config`; a `tsconfig.json` extending a preset; an `eslint.config.js` built from the shared config.
3. Tests in `tests/` with a `vitest.config.ts`.
4. A `README.md` (and `docs/` for topics), linked from the index in [CLAUDE.md](../CLAUDE.md), and a row in the table above.
5. If it adds a task name or needs environment variables, add them to [turbo.json](../turbo.json) and this file.
