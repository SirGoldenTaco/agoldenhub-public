# @agoldenhub/golden-test-windows (apps/golden-test/windows)

aGoldenTest for Windows: the portable `aGoldenTest.exe`. [src/main.ts](src/main.ts) opens one window showing [page/index.html](page/index.html). The electron-builder settings are `desktopBase()` from [@agoldenhub/desktop](../../../packages/desktop/docs/packaging.md#electron-builder-settings) plus this platform's target ([electron-builder.config.cjs](electron-builder.config.cjs)).

| Command                                                         | What                                   |
| --------------------------------------------------------------- | -------------------------------------- |
| `npx turbo run start --filter=@agoldenhub/golden-test-windows`  | build, then `electron .`               |
| `npx turbo run dist --filter=@agoldenhub/golden-test-windows`   | build, then electron-builder → `dist/` |
| `npm run typecheck -w @agoldenhub/golden-test-windows` / `lint` | `src/` and the build config            |

Generated, git-ignored: `out/`, `dist/`.
