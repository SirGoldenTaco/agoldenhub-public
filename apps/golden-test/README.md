# aGoldenTest (apps/golden-test)

aGoldenTest on three platforms, scaffolded by `turbo gen run app` ([docs/monorepo.md](../../docs/monorepo.md#scaffolding-an-app)). This folder only groups them; each is its own workspace.

| Folder                                     | Package                                  | What                                 |
| ------------------------------------------ | ---------------------------------------- | ------------------------------------ |
| [windows](windows/README.md)               | `@agoldenhub/golden-test-windows`        | Electron, portable `aGoldenTest.exe` |
| [linux-appimage](linux-appimage/README.md) | `@agoldenhub/golden-test-linux-appimage` | Electron, `aGoldenTest.AppImage`     |
| [android](android/README.md)               | `@agoldenhub/golden-test-android`        | a WebView, the APK                   |

Each shows a placeholder page: `page/index.html` in the desktop folders, `app/src/main/assets/index.html` on Android. Once the app has a real page, build it in one workspace and copy it in, as aGoldenHub does with apps/ui ([packaging](../../packages/desktop/docs/packaging.md)).
