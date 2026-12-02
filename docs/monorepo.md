# Monorepo build pipeline

npm workspaces (`apps/*`, `packages/*`) with [Turborepo](https://turborepo.com) running the tasks. The root scripts and day-to-day commands are in [CLAUDE.md](../CLAUDE.md#using-the-monorepo); this file explains what turbo does with them ([turbo.json](../turbo.json)).

## Workspaces and their dependencies

| Workspace                              | Path                                                                        | Depends on (workspaces)                   | Produces                                              |
| -------------------------------------- | --------------------------------------------------------------------------- | ----------------------------------------- | ----------------------------------------------------- |
| `@agoldenhub/tsconfig`                 | [packages/tsconfig](../packages/tsconfig/README.md)                         | none                                      | nothing (JSON presets)                                |
| `@agoldenhub/eslint-config`            | [packages/eslint-config](../packages/eslint-config/README.md)               | none                                      | nothing (JS config)                                   |
| `@agoldenhub/shared`                   | [packages/shared](../packages/shared/README.md)                             | tsconfig, eslint-config                   | `dist/` (`build`)                                     |
| `@agoldenhub/svelte-components`        | [packages/svelte-components](../packages/svelte-components/README.md)       | tsconfig, eslint-config                   | nothing: consumed as source                           |
| `@agoldenhub/app-store-svelte-app`     | [apps/app-store/svelte-app](../apps/app-store/svelte-app/README.md)         | shared, svelte-components                 | `build/` (`build`)                                    |
| `@agoldenhub/desktop`                  | [packages/desktop](../packages/desktop/README.md)                           | shared; ui (devDependency, for its build) | `out/`, `page/` (`build`)                             |
| `@agoldenhub/app-store-windows`        | [apps/app-store/windows](../apps/app-store/windows/README.md)               | desktop                                   | `out/` (`build`); `dist/aGoldenHub.exe` (`dist`)      |
| `@agoldenhub/app-store-linux-appimage` | [apps/app-store/linux-appimage](../apps/app-store/linux-appimage/README.md) | desktop                                   | `out/` (`build`); `dist/aGoldenHub.AppImage` (`dist`) |
| `@agoldenhub/app-store-android`        | [apps/app-store/android](../apps/app-store/android/README.md)               | ui (devDependency, for its build)         | the APK (`apk`)                                       |

A `devDependency` on a workspace exists only to order the builds: `^build` means "the `build` task of every workspace I depend on", so the desktop and Android apps get the ui built first.

## Tasks

| Task                               | `dependsOn`                                 |       Cached        | Notes                                                                                                                                                                                                            |
| ---------------------------------- | ------------------------------------------- | :-----------------: | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `build`                            | `^build`                                    |         yes         | outputs `build/**`, `out/**`, `page/**`, `dist/**` are restored on a cache hit                                                                                                                                   |
| `dev`                              | `^build`                                    |         no          | persistent (the Vite dev server); the root `npm run dev` filters it to `@agoldenhub/app-store-svelte-app`                                                                                                        |
| `dist`                             | `build`                                     |         no          | the same workspace's `build` first; passes `CSC_*` (electron-builder code signing) through. The root `dist` / `dist:linux` filter it to `@agoldenhub/app-store-windows` / `@agoldenhub/app-store-linux-appimage` |
| `start`                            | `build`                                     |         no          | persistent (`electron .`); the root `npm start` ([scripts/start.mjs](../scripts/start.mjs)) filters it to this system's desktop app                                                                              |
| `apk`                              | `^build`                                    |         no          | `GITHUB_RUN_NUMBER` and `UPDATE_TOKEN` are hashed inputs; `JAVA_HOME`, `ANDROID_*`, `GRADLE_*`, `KS_*` are passed through                                                                                        |
| `test`, `typecheck`, `lint`        | `^build`                                    |         yes         | no outputs (only logs are cached); `^build` so imports of `@agoldenhub/shared` resolve to a built `dist/`                                                                                                        |
| `sync`                             | none                                        |         no          | `@agoldenhub/app-store-svelte-app` only: `svelte-kit sync`, which generates the `$app/tsconfig` its tsconfig extends                                                                                             |
| `//#vitest:run`, `//#vitest:watch` | `shared#build`, `app-store-svelte-app#sync` | run: yes, watch: no | root tasks behind `npm run test:projects` / `test:watch`: [Vitest projects](#vitest-projects)                                                                                                                    |

A workspace without a script for a task is skipped for it (for example `svelte-components` has no `build`, `android` only has `apk`).

`npm run dist` therefore runs: `shared#build` → `ui#build` → `desktop#build` (tsc + copy-page) → `windows#build` (tsc) → `windows#dist`. What happens inside the desktop steps: [packaging.md](../packages/desktop/docs/packaging.md).

## Vitest projects

Two ways to run the tests, following Turborepo's [hybrid approach](https://turborepo.dev/docs/guides/tools/vitest#hybrid-approach):

- `npm run test`: turbo runs each workspace's own `test` script. It is cached per workspace, so a change only re-runs the workspaces it touches. CI uses this.
- `npm run test:projects` (once) and `npm run test:watch` (watch mode): one Vitest process at the root runs every workspace's tests as a [Vitest project](https://vitest.dev/guide/projects), with one report. [vitest.config.mjs](../vitest.config.mjs) lists each workspace's own `vitest.config.ts`, so a workspace's settings stay in its own config. Each project is named after its package: `npm run test:projects -- -- --project @agoldenhub/desktop` (or `npx vitest run --project …` once `shared` is built).

The root scripts go through turbo root tasks (`//#vitest:run`, `//#vitest:watch`) so `@agoldenhub/shared` is built and `svelte-kit sync` has run first. A root task's inputs are the whole repository, so `//#vitest:run` misses the cache on any change. A new workspace with a `vitest.config.ts` under `apps/*/*` or `packages/*` is picked up without changing the root config.

## Environment variables

Turbo 2 runs tasks in strict environment mode: a task sees only the variables listed for it in `turbo.json` (`env` changes the cache hash, `passThroughEnv` doesn't) plus a few system ones. A task that needs a new variable must have it added there, or it silently gets nothing. `globalPassThroughEnv` holds `WINDIR` (where `helper/build.cjs` finds the C# compiler) for every task.

Lint enforces this: `turbo/no-undeclared-env-vars` ([eslint-config](../packages/eslint-config/README.md)) fails on any `process.env.X` not declared in `turbo.json`. `packages/desktop` turns it off for `src/` and `tests/`: the main process reads the user's machine env at run time, which is no task input.

## Caching

The cache is local (`.turbo/` in each workspace and the root, git-ignored). A task re-runs when its workspace's files, its dependencies' outputs, or its hashed `env` change. If a build output looks stale, `npx turbo run build --force` ignores the cache.

The root `npm run typecheck` also runs `tsc -p tsconfig.json` at the root, outside turbo, for the root `*.mjs` and `scripts/*.mjs` files and `apps/app-store/svelte-app/vite.config.mjs`.

## Adding a workspace

A new app (windows, linux-appimage and android shells) comes from `turbo gen app`: [CLAUDE.md → Starting a new app](../CLAUDE.md#starting-a-new-app). By hand:

1. A folder under `apps/` (something that runs or ships) or `packages/` (something other workspaces import), with a `package.json` whose scripts use the task names above.
2. `devDependencies` on `@agoldenhub/tsconfig` and `@agoldenhub/eslint-config`; a `tsconfig.json` extending a preset; an `eslint.config.js` built from the shared config.
3. Tests in `tests/` with a `vitest.config.ts`.
4. A `README.md` (and `docs/` for topics), linked from the index in [CLAUDE.md](../CLAUDE.md), and a row in the table above.
5. If it adds a task name or needs environment variables, add them to [turbo.json](../turbo.json) and this file.
