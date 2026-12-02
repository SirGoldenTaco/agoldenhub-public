# Monorepo build pipeline

npm workspaces (`apps/*`, `packages/*`) with [Turborepo](https://turborepo.com) running the tasks. The root scripts and day-to-day commands are in [CLAUDE.md](../CLAUDE.md#using-the-monorepo); this file explains what turbo does with them ([turbo.json](../turbo.json)).

## Workspaces and their dependencies

| Workspace                              | Path                                                                        | Depends on (workspaces)                                         | Produces                                              |
| -------------------------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------- | ----------------------------------------------------- |
| `@agoldenhub/tsconfig`                 | [packages/tsconfig](../packages/tsconfig/README.md)                         | none                                                            | nothing (JSON presets)                                |
| `@agoldenhub/eslint-config`            | [packages/eslint-config](../packages/eslint-config/README.md)               | none                                                            | nothing (JS config)                                   |
| `@agoldenhub/types`                    | [packages/types](../packages/types/README.md)                               | tsconfig, eslint-config                                         | `dist/` (`build`)                                     |
| `@agoldenhub/svelte-components`        | [packages/svelte-components](../packages/svelte-components/README.md)       | tsconfig, eslint-config                                         | nothing: consumed as source                           |
| `@agoldenhub/app-store-svelte-app`     | [apps/app-store/svelte-app](../apps/app-store/svelte-app/README.md)         | types, svelte-components                                        | `build/` (`build`)                                    |
| `@agoldenhub/desktop`                  | [packages/desktop](../packages/desktop/README.md)                           | types; ui (devDependency, for its build and the contract types) | `out/`, `page/` (`build`)                             |
| `@agoldenhub/app-store-windows`        | [apps/app-store/windows](../apps/app-store/windows/README.md)               | desktop                                                         | `out/` (`build`); `dist/aGoldenHub.exe` (`dist`)      |
| `@agoldenhub/app-store-linux-appimage` | [apps/app-store/linux-appimage](../apps/app-store/linux-appimage/README.md) | desktop                                                         | `out/` (`build`); `dist/aGoldenHub.AppImage` (`dist`) |
| `@agoldenhub/app-store-android`        | [apps/app-store/android](../apps/app-store/android/README.md)               | ui (devDependency, for its build)                               | the APK (`apk`)                                       |

A `devDependency` on a workspace exists only to order the builds: `^build` means "the `build` task of every workspace I depend on", so the desktop and Android apps get the ui built first.

## Dependency versions

Every third-party version is declared once, in the root [package.json](../package.json): its `devDependencies` hold the version, and its `overrides` (`"electron-builder": "$electron-builder"`) force that version on every workspace. A workspace lists the package it uses with `"*"`, in `dependencies`, `devDependencies` or `peerDependencies`, exactly as it lists `@agoldenhub/*` workspaces. npm hoists each package to the root `node_modules`, so there is one copy, and turbo still hashes each workspace's resolved versions from the lockfile.

- Bump a version: edit it in the root `package.json`, then `npm install`.
- Use a new package in a workspace: add it with its version to the root `devDependencies` and `overrides`, and with `"*"` to the workspace.
- `@vitest/coverage-v8`: exact (`5.1.2`), because it requires the same `vitest` version (an exact peer dependency). Bump the two together.
- Electron: the version is exact (`45.5.0`). electron-builder reads it from the installed `electron`, so `"*"` in an app's `package.json` is enough.
- Install scripts: npm 12 blocks every dependency's install script unless the root `allowScripts` lists it. `esbuild@0.28.2` is approved (pinned: re-approve after a bump with `npm install-scripts approve esbuild`); `electron-winstaller` is denied (Squirrel installer, unused: we ship a portable `.exe` and an AppImage). When `npm install` warns about blocked scripts, review with `npm install-scripts ls`, then `approve` or `deny`. The root [.npmrc](../.npmrc) sets `fund=false` and `audit=false` to keep install output short; run `npm audit` yourself.

## Tasks

| Task                               | `dependsOn`                                |       Cached        | Notes                                                                                                                                                                                                                                             |
| ---------------------------------- | ------------------------------------------ | :-----------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `build`                            | `^build`                                   |         yes         | outputs `build/**`, `out/**`, `page/**`, `dist/**` are restored on a cache hit                                                                                                                                                                    |
| `dev`                              | `^build`                                   |         no          | persistent (the Vite dev server); the root `npm run dev` filters it to `@agoldenhub/app-store-svelte-app`                                                                                                                                         |
| `dist`                             | `build`                                    |         no          | the same workspace's `build` first; passes `CSC_*` (electron-builder code signing) through. The root `dist` / `dist:linux` filter it to `@agoldenhub/app-store-windows` / `@agoldenhub/app-store-linux-appimage`                                  |
| `start`                            | `build`                                    |         no          | persistent (`electron .`); the root `npm start` (`agoldenhub-start app-store`, a bin of [@agoldenhub/desktop](../packages/desktop/README.md#commands)) filters it to this system's desktop app                                                    |
| `apk`                              | `^build`                                   |         no          | `GITHUB_RUN_NUMBER` and `UPDATE_TOKEN` are hashed inputs; `JAVA_HOME`, `ANDROID_*`, `GRADLE_*`, `KS_*` are passed through                                                                                                                         |
| `test`, `typecheck`, `lint`        | `^build`                                   |         yes         | no outputs (only logs are cached); `^build` so imports of `@agoldenhub/types` resolve to a built `dist/`                                                                                                                                          |
| `deps`                             | none                                       |         no          | non-npm dependencies a workspace needs before its build (npm ones come from the root `npm install`): `android` fetches Gradle plugins and resolves its dependency graph. Passes `JAVA_HOME`, `ANDROID_*`, `GRADLE_*` through. Root `npm run deps` |
| `sync`                             | none                                       |         no          | `@agoldenhub/app-store-svelte-app` only: `svelte-kit sync`, which generates the `$app/tsconfig` its tsconfig extends                                                                                                                              |
| `//#vitest:run`, `//#vitest:watch` | `types#build`, `app-store-svelte-app#sync` | run: yes, watch: no | root tasks behind `npm run test` / `test:watch`: [Vitest projects](#vitest-projects)                                                                                                                                                              |
| `//#vitest:coverage`               | `types#build`, `app-store-svelte-app#sync` |         yes         | root task behind `npm run coverage`; output `coverage/**` is restored on a cache hit: [Coverage](#coverage)                                                                                                                                       |

A workspace without a script for a task is skipped for it (for example `svelte-components` has no `build`, `android` only has `apk` and `deps`).

`npm run dist` therefore runs: `types#build` → `ui#build` → `desktop#build` (tsc + copy-page) → `windows#build` (tsc) → `windows#dist`. What happens inside the desktop steps: [packaging.md](../packages/desktop/docs/packaging.md).

## Vitest projects

Two ways to run the tests, following Turborepo's [hybrid approach](https://turborepo.dev/docs/guides/tools/vitest#hybrid-approach):

- `npm run test` (once) and `npm run test:watch` (watch mode): one Vitest process at the root runs every workspace's tests as a [Vitest project](https://vitest.dev/guide/projects), with one report. [vitest.config.mjs](../vitest.config.mjs) lists each workspace's own `vitest.config.ts`, so a workspace's settings stay in its own config. Projects loaded from a config file inherit nothing from the root config: a per-test option there (`pool`, `environment`, …) has no effect, so put it in each workspace's config. Each project is named after its package: `npm run test -- -- --project @agoldenhub/desktop` (or `npx vitest run --project …` once `types` is built).
- `npm run test:workspaces` (`turbo run test`): turbo runs each workspace's own `test` script. It is cached per workspace, so a change only re-runs the workspaces it touches. CI and the pre-commit hook use this.

The root scripts go through turbo root tasks (`//#vitest:run`, `//#vitest:watch`) so `@agoldenhub/types` is built and `svelte-kit sync` has run first. A root task's inputs are the whole repository, so `//#vitest:run` misses the cache on any change. A new workspace with a `vitest.config.ts` under `apps/*/*` or `packages/*` is picked up without changing the root config.

## Coverage

`npm run coverage` (`turbo run vitest:coverage`, the root script `vitest run --coverage`) runs the same single Vitest process as `npm run test` with V8 coverage ([@vitest/coverage-v8](https://vitest.dev/guide/coverage)) and writes the report to the root `coverage/` (git- and Prettier-ignored):

- `coverage/index.html`: the browsable report, per folder and file, with uncovered lines marked.
- `coverage/coverage-summary.json`: statements, branches, functions and lines per file and in total, for scripts and CI.
- the terminal prints the totals (`text-summary`).

The settings are in the root [vitest.config.mjs](../vitest.config.mjs), not in the workspaces' `vitest.config.ts`: with Vitest projects only the root config's `coverage` options apply. It counts every `.ts` and `.svelte` file under `packages/*/src/` and `apps/*/*/src/` (without `*.d.ts`), so a file no test imports shows at 0%. Barrels and type-only files have no statements and don't change the numbers. The report is written even when a test fails; the run still fails.

There are no thresholds yet: once the baseline is known, `coverage.thresholds` in the root config will make the run fail when coverage drops.

## Pre-commit hook

[.githooks/pre-commit](../.githooks/pre-commit) runs before every commit:

1. `prettier --check` on the staged files (their working-tree content; files Prettier doesn't know are skipped). Fix with `npm run format`.
2. `turbo run lint typecheck test --affected`: the workspaces changed since `main`, cached, failing tasks' logs only.
3. `tsc -p tsconfig.json` for the root `*.mjs` files.

`npm install` turns it on: the root `prepare` script sets `git config core.hooksPath .githooks` (shared by all worktrees of the clone). `git commit --no-verify` skips it once. CI runs the same checks over the whole repo ([packaging.md → CI](../packages/desktop/docs/packaging.md#ci)).

## Environment variables

Turbo 2 runs tasks in strict environment mode: a task sees only the variables listed for it in `turbo.json` (`env` changes the cache hash, `passThroughEnv` doesn't) plus a few system ones. A task that needs a new variable must have it added there, or it silently gets nothing. `globalPassThroughEnv` holds `WINDIR` (where `helper/build.cjs` finds the C# compiler) for every task.

Lint enforces this: `turbo/no-undeclared-env-vars` ([eslint-config](../packages/eslint-config/README.md)) fails on any `process.env.X` not declared in `turbo.json`. `packages/desktop` turns it off for `src/` and `tests/`: the main process reads the user's machine env at run time, which is no task input.

## Caching

The cache is local (`.turbo/` in each workspace and the root, git-ignored). A task re-runs when its workspace's files, its dependencies' outputs, or its hashed `env` change. If a build output looks stale, `npx turbo run build --force` ignores the cache.

The root `npm run typecheck` also runs `tsc -p tsconfig.json` at the root, outside turbo, for the root `*.mjs` files and `apps/app-store/svelte-app/vite.config.mjs`.

## Adding a workspace

A new app (windows, linux-appimage and android shells) comes from `turbo gen app`: [CLAUDE.md → Starting a new app](../CLAUDE.md#starting-a-new-app). By hand:

1. A folder under `apps/` (something that runs or ships) or `packages/` (something other workspaces import), with a `package.json` whose scripts use the task names above.
2. `devDependencies` on `@agoldenhub/tsconfig` and `@agoldenhub/eslint-config`; a `tsconfig.json` extending a preset; an `eslint.config.js` built from the shared config. Third-party packages with `"*"` ([Dependency versions](#dependency-versions)).
3. Tests in `tests/` with a `vitest.config.ts`.
4. A `README.md` (and `docs/` for topics), linked from the index in [CLAUDE.md](../CLAUDE.md), and a row in the table above.
5. If it adds a task name or needs environment variables, add them to [turbo.json](../turbo.json) and this file.
