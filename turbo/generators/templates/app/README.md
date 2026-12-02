# {{ title }} (apps/{{ name }})

{{ title }} on three platforms, scaffolded by `turbo gen run app` ([CLAUDE.md](../../CLAUDE.md#starting-a-new-app)). This folder only groups them; each is its own workspace.

| Folder                             | Package                                  | What                                                     |
| ---------------------------------- | ---------------------------------------- | -------------------------------------------------------- |
| [windows](windows/README.md)               | `@agoldenhub/{{ name }}-windows`        | Electron, portable `{{ title }}.exe`                     |
| [linux-appimage](linux-appimage/README.md) | `@agoldenhub/{{ name }}-linux-appimage` | Electron, `{{ title }}.AppImage`                         |
| [android](android/README.md)               | `@agoldenhub/{{ name }}-android`        | a WebView, the APK                                       |

Each shows a placeholder page: `page/index.html` in the desktop folders, `app/src/main/assets/index.html` on Android. Once the app has a real page, build it in one workspace and copy it in, as aGoldenHub does with apps/ui ([packaging](../../packages/desktop/docs/packaging.md)).
