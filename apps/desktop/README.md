# agoldenhub (apps/desktop)

The Windows and Linux app: an Electron main process around the page from [apps/ui](../ui/README.md) (the same page the Android app shows). It finds the aGolden apps installed on this computer, asks GitHub for their newest releases, installs, updates, opens and uninstalls them, and adds a tray icon and update notifications. ES modules; the only runtime dependency besides Electron is [@agoldenhub/shared](../../packages/shared/README.md).

## Commands

| Command                                           | What                                                                                                                                                                                                 |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm start` (repo root)                           | builds this app and its dependencies through turbo, then runs `electron .`                                                                                                                           |
| `npm run build -w agoldenhub`                     | `tsc` (`src/` → `out/`), then [scripts/copy-page.mjs](scripts/copy-page.mjs) copies the ui build into `page/`. Needs `@agoldenhub/ui` built first: prefer `npx turbo run build --filter=agoldenhub`. |
| `npm run dist` / `npm run dist:linux` (repo root) | build, then electron-builder → `dist/aGoldenHub.exe` (portable) / `dist/aGoldenHub.AppImage`                                                                                                         |
| `npm run helper -w agoldenhub`                    | Windows only: compiles the native helper into `native/aghelper.exe`                                                                                                                                  |
| `npm run typecheck -w agoldenhub`                 | `src/`, `tests/`, and the CommonJS / script files ([tsconfig.cjs.json](tsconfig.cjs.json))                                                                                                           |
| `npm run lint -w agoldenhub`                      | ESLint                                                                                                                                                                                               |
| `npm run test -w agoldenhub`                      | Vitest in Node (no Electron); tests live in `tests/`                                                                                                                                                 |

Generated, git-ignored: `out/`, `page/`, `dist/`, `native/`, `update-config.json`.

## Docs

- [docs/architecture.md](docs/architecture.md): folders and layer rules, start-up, IPC and security, data on disk
- [docs/packaging.md](docs/packaging.md): build → copy-page → electron-builder, what goes into the asar, the native helper, CI releases
- The page's side of the bridge (call names, `trayOpt`, page functions): [apps/ui/docs/host-bridge.md](../ui/docs/host-bridge.md)
- What `status` returns: [packages/shared/docs/contract.md](../../packages/shared/docs/contract.md)
