# aGoldenHub

All the aGolden apps in one place, on Windows and Android: what's installed on this device, which version, the newest version, and one click to install, open, update or uninstall any of them.

Free and open source. The downloads are built from the code in this repository by GitHub, and you can check that yourself (see [Checking it yourself](#checking-it-yourself)).

## Preview

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/hub-apps-dark.png"><img src="docs/screenshots/hub-apps-dark.png" width="420" alt="Your apps"></a><br><b>Your apps</b></td><td align="center" valign="top"><a href="docs/screenshots/hub-apps-light.png"><img src="docs/screenshots/hub-apps-light.png" width="420" alt="Light theme"></a><br><b>Light theme</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/hub-settings-dark.png"><img src="docs/screenshots/hub-settings-dark.png" width="420" alt="Settings"></a><br><b>Settings</b></td><td align="center" valign="top"><a href="docs/screenshots/hub-phone-amoled.png"><img src="docs/screenshots/hub-phone-amoled.png" width="220" alt="On Android (AMOLED)"></a><br><b>On Android (AMOLED)</b></td></tr>
</table>

<sub>The screenshots are the app's own interface made from this code (the small *Web* / *Android* label next to its name is the preview mode they were taken in). The apps, versions and paths shown are made up (`C:\Users\You\…`).</sub>

## What it does

- **Every aGolden app in one list:** [aGoldenTimer](https://github.com/SirGoldenTaco/agoldentimer-public), [aGoldenSpecs](https://github.com/SirGoldenTaco/agoldenspecs-public), [aGoldenNoise](https://github.com/SirGoldenTaco/agoldennoise-public) and [aGoldenMeme](https://github.com/SirGoldenTaco/agoldenmeme-public), plus [aGoldenDiagnose](https://github.com/SirGoldenTaco/agoldendiagnose-app) on Windows, with the version you have and the newest one.
- **One click:** Install, Open, Update, Uninstall, and a link to each app's GitHub page.
- **Check for updates:** checks every app at once (Windows: the button at the top; Android: pull down) and shows what it found, with **Update all** and **Later**. Nothing downloads until you press **Update all** or an app's own **Update**.
- **Update notifications (optional):** off until you turn on *Tell me about updates*; checked a few times a day, on Windows from the tray.
- **✨ What's new (optional):** with your own Claude API key: what changed in an update, in plain words.
- **Sort my apps by how much I use them (optional, off):** the apps you use most come first, with quick-launch tiles at the top (see *What it touches*). Off: alphabetical.
- **Root on Android (optional, off):** *Install without asking* installs without Android's prompt; *Update my apps automatically* keeps your apps up to date in the background. It's the only way updates ever install by themselves.
- **Start-menu shortcuts (optional, off, Windows):** *Add a Start-menu shortcut when installing an app*. Off: open your apps from the Hub with **Open**.
- **Clean uninstall:** removes the app, its Start-menu shortcut (if there is one) and its "start with Windows" entry; *Also delete its settings and saved data* is a separate box that starts unticked. (It deletes the app's folder in `%APPDATA%`; files an app saved elsewhere, like [aGoldenDiagnose](https://github.com/SirGoldenTaco/agoldendiagnose-app)'s reports in Documents or your saved memes, stay.)
- **Your look:** Light, Dark and AMOLED themes, text size; minimize / close to the system tray and start with Windows (all off).

**Everything starts off.** Every switch in Settings is off the first time you open it, and the app doesn't go online until you press something. The theme follows your device's light / dark setting until you pick one.

## Download and run

### Windows 10 / 11 (64-bit)
1. Download **`aGoldenHub.exe`** from the [latest release](https://github.com/SirGoldenTaco/agoldenhub-public/releases/latest).
2. Run it. Nothing to install.
3. The file isn't code-signed (that costs money every year), so Windows may say *"Windows protected your PC"*: click **More info → Run anyway**. To be sure the file is really built from this code, see [Checking it yourself](#checking-it-yourself).

### Android 10 or newer
1. Download **`aGoldenHub.apk`** from the [latest release](https://github.com/SirGoldenTaco/agoldenhub-public/releases/latest) on your phone.
2. Open it and allow your browser to install apps when Android asks.
3. Install. Updates come from this repo only.

## What it touches on your PC

### Windows
| | |
|---|---|
| **Reads** | Only if *Sort my apps by how much I use them* is on: the name of the program in front, every 30 s (only time in aGolden apps is counted). The list of running programs (to show which aGolden apps are open). Desktop, Downloads and Documents, one folder deep, looking only for the aGolden apps' `.exe` names. The version stamped in those `.exe` files. |
| **Writes** | `%APPDATA%\aGoldenHub` (its list, settings, your Claude key if you add one, and, only with usage sorting on, minutes per day in each aGolden app for 60 days). Apps it installs go in `%LOCALAPPDATA%\Programs\<App>`; shortcuts in *Start menu → aGolden* only if you turn that on. |
| **Changes to Windows** | Only if you turn on *Start with Windows*: one entry in your user's startup list. Uninstalling an app removes that app's own startup entry and shortcut. |
| **Administrator rights** | Never asked for. |

### Android
| | |
|---|---|
| **Reads** | Which aGolden apps are installed. How long each was used, only if you grant *Usage access* in Android's settings. |
| **Writes** | Its own private storage, and the downloaded `.apk` while installing. |
| **Permissions** | Internet; install and uninstall apps (Android asks each time); notifications (asked only when you turn on *Tell me about updates*); run at startup and background jobs (only for notifications or root *Update automatically*); Usage access (only if you grant it). It can only see the 4 aGolden public apps. |
| **Root (optional)** | Only if you allow it in your root manager: installs updates with `pm install` so Android doesn't ask each time. |

## What it sends over the internet

**By itself:** nothing. It only checks when you press *Check for updates* (Windows) or pull down (Android), or a few times a day if you turn on *Tell me about updates*. Updates install by themselves only with root and *Update my apps automatically* on.

- **On Windows,** the built-in spell checker is off, so no spelling dictionary is downloaded when the app opens.

Everything else happens only when you use the feature:

- **Update checks:** `api.github.com`: which release is newest for each of the aGolden public repos (the 5 `agolden…-public` repos, and `agoldendiagnose-app` on Windows). No account, no token.
- **Install / Update / Update all:** downloads that app's `.exe` or `.apk` from its GitHub release, only when you press it.
- **✨ What's new (optional):** gets the list of changes (commit messages) between your version and the newest from GitHub, and sends it to `api.anthropic.com` with your own Claude API key.

That's the complete list of addresses in the code. There's no account, no ads, no analytics and no log server. A Claude API key, if you add one, stays on your device and goes only to `api.anthropic.com` (each answer costs a few cents on your own Claude Console account).

## Checking it yourself

- **The code:** everything the app runs is in this repo (`desktop/` and `ui/` for Windows, `android/` for Android).
- **Built by GitHub:** every release is made by GitHub Actions from this code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), on GitHub's own machines; nothing is uploaded by hand. Each release names the commit and links to the exact build.
- **Signed attestations:** GitHub signs a record of which build made each file. With the [GitHub CLI](https://cli.github.com):
  ```
  gh attestation verify aGoldenHub.exe -R SirGoldenTaco/agoldenhub-public
  gh attestation verify aGoldenHub.apk -R SirGoldenTaco/agoldenhub-public
  ```
- **SHA-256 and VirusTotal:** every release lists each file's SHA-256 and links its VirusTotal scan (about 70 antivirus engines).
- **No log server:** the app has no address to send logs or reports to.
- **The Android signing key** belongs to the aGolden public editions only; its certificate names no person (`CN=aGolden public edition`).
- **Build it yourself:** fork the repo and run the *Build apps* workflow, or on your PC:

  Windows (Node.js 22):
  ```
  cd desktop
  mkdir web & copy ..\ui\index.html web\index.html
  npm install
  npm run dist
  ```
  Android (JDK 17, Android SDK, Gradle 8.9):
  ```
  cd android
  gradle :app:assembleRelease
  ```

## Removing it

**Windows:** Close it (also from the tray), delete `aGoldenHub.exe`, then delete `%APPDATA%\aGoldenHub` and the *Start menu → aGolden* folder if you want its settings and shortcuts gone. Apps it installed stay until you uninstall them (from the Hub, or by deleting `%LOCALAPPDATA%\Programs\<App>`).

**Android:** uninstall it like any app (long-press its icon → Uninstall); its data goes with it.

## Notes

- Windows 10 / 11 (64-bit) and Android 10 or newer.
- Usage sorting is off until you turn it on; on Android it also needs *Usage access*.
- A hobby project, provided as is, without warranty.
- Found a bug? [Open an issue](../../issues/new/choose) (keep personal details out of it). A security problem? See [SECURITY.md](.github/SECURITY.md).

## What changed

See [CHANGELOG.md](CHANGELOG.md). Each release also lists the files changed since the one before, with a link to the line-by-line comparison.

## Licence

[MIT](LICENSE).

## About

All the aGolden apps in one place, on Windows and Android: what's installed, which version, what's new, and one click to install, open, update or uninstall them. No account, no tracking.
