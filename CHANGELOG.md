# What changed in aGoldenHub

Newest first. Each release on GitHub also lists the files changed since the one before.

## 1.5

- **New: [aGoldenFinder](https://github.com/SirGoldenTaco/agoldenfinder-public) and [aGoldenReaction](https://github.com/SirGoldenTaco/agoldenreaction-public) are in the list** (Windows and Linux): install, open, update and uninstall them from aGoldenHub, like the other apps. Not in the Android list (no Android version yet).

## 1.4

- **Fixed:** on Windows, 1.3 closed with an error as it opened.

## 1.3 (taken down: closed with an error on Windows; replaced by 1.4)

- **New: Linux (64-bit).** Download `aGoldenHub.AppImage` from the release, make it runnable and open it; nothing to install, no administrator rights. Built by GitHub on its own Linux machine, with its SHA-256, a build attestation and a VirusTotal scan on the release page, like the Windows and Android files. On Linux it installs the apps into `~/Applications`; *Add apps to the app menu* and *Start when I sign in* are optional (off).
- **Every download is checked:** before an app is installed or updated, its SHA-256 must match the one GitHub lists for that release; if it doesn't, nothing is installed.
- **[aGoldenDiagnose](https://github.com/SirGoldenTaco/agoldendiagnose-app) on Windows now installs from its zip** (`aGoldenDiagnose-windows.zip`, the app and its helper side by side) into `%LOCALAPPDATA%\Programs\aGoldenDiagnose`; its settings and reports aren't touched. On Linux it installs its `.AppImage`.
- **New, off: Install right away when I press Check for updates** (Settings → Updates). On: a new version found by a check you start installs at once. Off (the default): the app only says what it found and waits for you to press Update. Update all / Later stays the default.

## 1.2

- **[aGoldenDiagnose](https://github.com/SirGoldenTaco/agoldendiagnose-app) (Windows) is now in the list:** install, open, update and uninstall it from aGoldenHub, like the other apps. It comes from its own public repo, [agoldendiagnose-app](https://github.com/SirGoldenTaco/agoldendiagnose-app).
- **Same rules as every app:** Check for updates only shows what it found; nothing installs until you press Update or Update all; no Start-menu shortcut is made unless that setting is on; "Also delete its settings and saved data" starts unticked.

## 1.1 — first public release

- **First public release:** every aGolden app in one list, with the version you have and the newest one: Install, Open, Update, Uninstall and GitHub links.
- **Everything starts off:** nothing is on until you choose it, and the app doesn't go online until you press something.
- **Updates:** Check for updates (Windows: the button at the top; Android: pull down) shows what it found, with Update all and Later. Nothing downloads until you press Update all or an app's own Update.
- **Optional (off):** update notifications (Tell me about updates), sort apps by how much you use them, a Start-menu shortcut for each app it installs (Windows), start with Windows, tray options.
- **Root on Android (optional, off):** install without asking, and update your apps automatically; the only way updates ever install by themselves.
- **✨ What's new (optional):** what changed in an update in plain words, with your own Claude API key.
- **Clean uninstall:** removes the app, its shortcut and its start-with-Windows entry; "Also delete its settings and saved data" starts unticked.
- **Your look:** Light, Dark and AMOLED themes (follows your device until you pick one), text size.
- **On Windows:** the spell checker is off, so nothing is downloaded when the app opens.
