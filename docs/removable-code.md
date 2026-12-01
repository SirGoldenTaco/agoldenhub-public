# Removable code

Found after the move to the Turborepo monorepo (`apps/ui`, `apps/desktop`, `apps/android`). Nothing here has been
removed yet. Already gone: `adapter-electron.mjs` (packaging now happens in `apps/desktop`, not in the UI build).

## Dead code (safe to delete)

| What                                                                                  | Where                                               | Evidence                                                                                                                                           |
| ------------------------------------------------------------------------------------- | --------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `onHostChange`                                                                        | `apps/ui/src/lib/components/hub/actions.ts:302-306` | only hit for the name is its definition                                                                                                            |
| Top barrel re-exports `showWindow, APPS, adminCan, status, install, uninstall, calls` | `apps/desktop/src/index.ts:3-5`                     | `main.ts` imports only `start`; also drop the re-exports only this barrel used (`actions/index.ts` install/uninstall, `shell/index.ts` showWindow) |
| `extra()` + `extras` array sent to the page                                           | `apps/android/.../Hub.java:308-316`                 | the page never reads `extras` (`apps/ui/src/lib/types.ts`)                                                                                         |
| `a[6].isEmpty()` branches, column `a[7]`                                              | `Hub.java:191, 287, 301, 303, 323`                  | every row has an APK name, and `a[7]` is `"y"` in every row                                                                                        |

## Exports with no importers (drop the `export` keyword)

- desktop: `trayMenu` (`shell/tray-menu.ts:157`), `cmp` (`core/versions.ts:29`), `fuse` (`platform/lnx.ts:102`),
  `RegRow` (`platform/registry.ts:2`), `AttachOptions` (`shell/tray.ts:255`); `WinFile`, `LinuxFile` and
  `InstalledVersion` are used only inside `base/types.ts`
- ui: `ClaudeRequest`, `ClaudeAnswer` (`claude/agc.ts`), `StatusKind`, `VersionPart` (`hub/model.ts`), `DangerResult`
  (`danger/bridge.ts`), `AdminQuestion` (`state/hub-overlays.svelte.ts`), `ThemeName` (`state/theme.svelte.ts`)

## Duplication (needs a small design change)

- **Version compare, three copies:** desktop `core/versions.ts:4-19`, ui `hub/model.ts:31-54`, Java `Hub.java:38-45`.
  ui `model.ts:81` recomputes "update available", which desktop `needsUpdate` already knows. Have status send an
  `updatable` flag and delete the ui copy.
- **Helpers:** `isRecord`, `errorMessage`, `sleep` in ui `lib/guards.ts` / `lib/timer.ts` and desktop
  `base/index.ts` / `base/security.ts`. A shared `packages/shared` workspace would remove one copy.
- **App list in `Hub.java:27-33`:** matches `static/catalog.json` field for field for the five Android apps. The APK
  already ships `catalog.json` (gradle assets = `apps/ui/build`), so Android could read it through `getAssets()` and
  filter `android: true`. That needs the package id and APK name added to `catalog.json`.

## Shipped but unused

- The APK gets all of `apps/ui/build/`: `admin-can.json`, `icon.ico`, `icon.png`, `brand/`, `_app/` (about 120 KB)
  that Android never reads. Filter them in gradle `sourceSets`, or have the ui build put them in a separate folder.
- `apps/ui/src/app.html:7` favicon `brand/favicon.png` is not in desktop `build.files`, so it 404s in the packaged
  app (this was already true before the move). Add `page/brand/**` or drop the link.

## Stale comments (old root paths: `desktop/*.js`, `ui-build/`, `tray.js`)

- ui: `lib/host.ts:1,35,44`, `hub/actions.ts:302`, `TrayRows.svelte:4,19,67`, `danger/bridge.ts:44`,
  `styles/hub.css:4-48`, `app.d.ts:8,12`, `lib/types.ts:1`
- desktop: `main.ts:7`, `platform/self.ts:6-8`, `shell/tray.ts:6`, `shell/start.ts:2`, `platform/single.ts:83`,
  `shell/danger.ts:3,386`, `base/security.ts:2`, `core/catalog.ts:26`; README "Rules" still names `index.js`, `events.js`
- android: `Hub.java:26` unresolved note "Windows too?"
