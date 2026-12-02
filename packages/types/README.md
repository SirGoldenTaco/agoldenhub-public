# @agoldenhub/shared

Plain TypeScript that runs unchanged in the page (browser), the Electron main process and Node: the host↔page status contract, the `catalog.json` types, guards for `unknown` values, timers and version compare.

## Use it from another workspace

Add `"@agoldenhub/shared": "*"` to the workspace's `dependencies`, then import from the package root:

```ts
import { needsUpdate, parseHubInfo, Timer, type AppEntry } from '@agoldenhub/shared';
```

The package exports compiled `dist/` (see `exports` in [package.json](package.json)), so it must be built before anything that imports it. Turbo does that (`"dependsOn": ["^build"]`, see [docs/monorepo.md](../../docs/monorepo.md)). `npm run dev` builds it once and does not watch it: after changing it, run `npm run build -w @agoldenhub/shared`.

Consumers: [apps/app-store/svelte-app](../../apps/app-store/svelte-app/README.md) (bundled into the page) and [packages/desktop](../desktop/README.md) (a runtime dependency, packed into each desktop app's asar: see [packaging](../desktop/docs/packaging.md)). The Android app is Java and keeps its own copy of the few rules it needs.

## What is in it

| File                                 | Exports                                                                                                                                  | Topic doc                            |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| [src/contract.ts](src/contract.ts)   | `HubInfo`, `AppEntry`, `DesktopStatus`, `Platform`, `BooleanSetting`, `InstallProgress`, `InstallResult`, `emptyHubInfo`, `parseHubInfo` | [docs/contract.md](docs/contract.md) |
| [src/catalog.ts](src/catalog.ts)     | `CatalogEntry`, `WinFile`, `LinuxFile`, `AndroidFile`                                                                                    | [docs/catalog.md](docs/catalog.md)   |
| [src/guards.ts](src/guards.ts)       | `isRecord`, `errorMessage`, `asString`, `asNumber`, `asStrings`                                                                          |                                      |
| [src/versions.ts](src/versions.ts)   | `compareVersions`, `tidyVersion` (`"v1.2.0"` → `"1.2"`), `needsUpdate`                                                                   | [docs/contract.md](docs/contract.md) |
| [src/time.ts](src/time.ts)           | `sleep`, `Timer` (one pending timeout that `start` replaces)                                                                             |                                      |
| [src/globals.d.ts](src/globals.d.ts) | declares `setTimeout` / `clearTimeout` only                                                                                              |                                      |

## Rules

- No DOM or Node types (`"types": []`, `lib: ES2023` in [tsconfig.json](tsconfig.json)): code here must run in every host. Anything that needs `window`, `fs` or Electron belongs in the app that has it.
- ESM with `.js` import specifiers (`module: nodenext`); `"sideEffects": false`, so importing does nothing.
- One barrel: [src/index.ts](src/index.ts) re-exports every file; add new files there.

## Commands

| Command (from the repo root)              | What                                   |
| ----------------------------------------- | -------------------------------------- |
| `npm run build -w @agoldenhub/shared`     | `tsc` → `dist/` with `.d.ts`           |
| `npm run typecheck -w @agoldenhub/shared` | `src/` and `tests/`                    |
| `npm run lint -w @agoldenhub/shared`      | ESLint                                 |
| `npm run test -w @agoldenhub/shared`      | Vitest in Node; tests live in `tests/` |
