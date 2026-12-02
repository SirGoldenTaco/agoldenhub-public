# @agoldenhub/golden-test-android (apps/golden-test/android)

aGoldenTest for Android: [MainActivity.java](app/src/main/java/com/agolden/goldentest/MainActivity.java) shows [assets/index.html](app/src/main/assets/index.html) in a WebView. Package and application id: `com.agolden.goldentest`.

Build needs JDK 17, Gradle and the Android SDK, as for [aGoldenHub's Android app](../../app-store/android/README.md), and a signing key: `KS_PATH` (default `app/release.jks`), `KS_PASS`, `KS_ALIAS` (default `goldentest`).

| Command                                                  | What                                   |
| -------------------------------------------------------- | -------------------------------------- |
| `npx turbo run apk --filter=@agoldenhub/golden-test-android` | release APK in `app/build/outputs/apk/release/` |

Generated, git-ignored: `.gradle/`, `build/`, `app/build/`, `local.properties`.
