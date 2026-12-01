# Desktop packaging and releases

How the desktop app goes from source to `aGoldenHub.exe` / `aGoldenHub.AppImage`, and how CI publishes releases (APK included). The turbo task graph behind the commands is in [docs/monorepo.md](../../../docs/monorepo.md).

## Build chain

`npm run dist` (or `dist:linux`) at the root runs, in order:

1. `@agoldenhub/shared` build: `tsc` → `packages/shared/dist/`.
2. `@agoldenhub/ui` build: `vite build` → `apps/ui/build/index.html` plus `static/` files.
3. `agoldenhub` build: `tsc` → `out/`, then [scripts/copy-page.mjs](../scripts/copy-page.mjs): empties `page/`, copies `apps/ui/build/` into it, and copies the app icons (`apps/ui/src/lib/assets/apps/*.png`) to `page/apps/` (the page has them inlined; the tray menu and Linux app menu need files). It fails if the ui build is missing.
4. `agoldenhub` dist: `electron-builder --win` (portable x64 → `dist/aGoldenHub.exe`) or `--linux` (AppImage x64 → `dist/aGoldenHub.AppImage`).

The electron-builder config is the `"build"` key of [package.json](../package.json). `publish` is `null`: electron-builder never uploads; CI does.

## What goes into the asar

`build.files` lists exactly what is packed:

| Included                                                             | Why                                                                          |
| -------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `out/**/*.js`                                                        | the compiled main process                                                    |
| `preload.cjs`                                                        | the page bridge                                                              |
| `update-config.json`                                                 | GitHub token (CI writes it; missing locally is fine)                         |
| `page/index.html`, `page/*.json`, `page/icon.png`, `page/apps/*.png` | the page, `catalog.json` / `admin-can.json`, icons                           |
| `node_modules/@agoldenhub/shared/dist/*.js`                          | the one runtime dependency (packed automatically as a production dependency) |

Excluded from workspace packages under `node_modules/@agoldenhub/*`: `src`, `.turbo`, `tsconfig.json`, `eslint.config.js`, `tests`, `docs`, `README.md`, and every `*.map` / `*.d.ts`. A new runtime dependency on another workspace package must build to plain JS and stay within these rules.

Outside the asar:

- `extraResources`: `native/aghelper.exe` → `resources/native/` (Windows; skipped when it wasn't built).
- `afterPack` ([ag-afterpack.cjs](../ag-afterpack.cjs), Windows only): writes `resources/app-files.json`, the list of every shipped file with its size and SHA-256. The Danger zone's Uninstall of an unzipped copy deletes only files that still match this list.
- `win.icon` is `page/icon.ico` (from `apps/ui/static/`).

## Native helper

The Windows helper is built from source, never committed as a binary: [helper/AgHelper.cs](../helper/AgHelper.cs) is compiled by [helper/build.cjs](../helper/build.cjs) with the C# compiler that ships with Windows (.NET Framework 4 `csc.exe`, x64, `winexe`) into `native/aghelper.exe`.

```sh
npm run helper -w agoldenhub   # Windows only
```

At run time the app uses `resources/native/aghelper.exe` when packaged, else `native/aghelper.exe`, else runs without it. Its protocol: [architecture.md](architecture.md#windows-helper).

## Versions

`version` in [package.json](../package.json) is the local version. CI sets `1.<run number>.0` before packaging (`npm pkg set version=… -w agoldenhub`), and the release tag is `v1.<run number>`. The Android app takes its version from the same run number ([android build](../../android/README.md)).

## CI

[.github/workflows/build.yml](../../../.github/workflows/build.yml) runs on push to `main` (changes to `*.md` only don't trigger it) and on manual dispatch.

**Job `build`** (windows-latest):

1. Node 22, `npm clean-install`, `npx turbo run build`.
2. Java 17 + Gradle 8.9; the signing key from secrets (`PUBLIC_KEYSTORE_*`), or a one-off key with a warning (such an APK can't update an earlier install).
3. `npm run apk` → `aGoldenHub.apk`.
4. Writes `apps/desktop/update-config.json`, sets the version, `npm run helper`, `npm run dist` → `aGoldenHub.exe`.
5. Release notes: [RELEASE-NOTES.md](../../../RELEASE-NOTES.md), the files changed since the previous release, SHA-256 sums, VirusTotal links (with `VIRUSTOTAL_API_KEY`), and `gh attestation verify` commands.
6. Build provenance attestation, `gh release create v1.<run>` with the APK and EXE, then deletes all but the 3 newest releases.

**Job `linux`** (ubuntu-latest, after `build`): same desktop steps with `npm run dist:linux`, attests the AppImage, uploads it to the same release and appends a Linux section to its notes.

User-facing release text goes in [RELEASE-NOTES.md](../../../RELEASE-NOTES.md) (this release) and [CHANGELOG.md](../../../CHANGELOG.md) (history).
